const questions = [
    {
        question: "What is the correct way to write “Hello World” in an alert box?",
        answers: [
            { text: "msg('Hello World')", correct: false },
            { text: "alertBox('Hello World')", correct: false },
            { text: "msgBox('Hello World')", correct: false },
            { text: "alert('Hello World')", correct: true },
        ]
    },
    {
        question: "How do you write a comment in JavaScript?",
        answers: [
            { text: "<!-- This is a comment --> ", correct: false },
            { text: "// This is a comment", correct: true },
            { text: "** This is a comment **", correct: false },
            { text: "# This is a comment", correct: false },
        ]
    },
    {

        question: "Which operator is used to assign a value to a variable?",
        answers: [
            { text: " * ", correct: false },
            { text: " - ", correct: false },
            { text: " = ", correct: true },
            { text: " == ", correct: false },
        ]
    },
    {

        question: "What will the following code output? console.log(2 + '2')",
        answers: [
            { text:4, correct: false },
            { text: 22, correct: true },
            { text: "NaN", correct: false },
            { text: "undefined", correct: false },
        ]
    },
    {

        question: "Which of the following is the correct way to create a variable in JavaScript?",
        answers: [
            { text: "var name = 'John'", correct: true },
            { text: "variable name = 'John'", correct: false },
            { text: "v name = 'John'", correct: false },
            { text: "String name = 'John'", correct: false },
        ]
    },
    {
        question: "What is the correct syntax to print something to the console?",
        answers: [
            { text: "print('Hello')", correct: false },
            { text: "console.print('Hello')", correct: false },
            { text: "console.log('Hello')", correct: true },
            { text: "echo('Hello')", correct: false },
        ]
    },
    {
        question: "Which keyword is used to declare a constant (a variable that cannot be changed)?",
        answers: [
            { text: "let", correct: false },
            { text: "var", correct: false },
            { text: "const", correct: true },
            { text: "fixed", correct: false },
        ]
    },
    {
        question: "What will this code output? console.log(typeof 'Hello')",
        answers: [
            { text: "String", correct: true },
            { text: "text", correct: false },
            { text: "object", correct: false },
            { text: "char", correct: false },
        ]
    },
    {
        question: "What does this expression return? (5 == '5')",
        answers: [
            { text: "true", correct: true },
            { text: "false", correct: false },
            { text: "undefined", correct: false },
            { text: "NaN", correct: false },
        ]
    },
    {
        question: "Which of the following is the correct way to write a function in JavaScript?",
        answers: [
            { text: "function myFunc() { }", correct: true },
            { text: "func myFunc() { } ", correct: false },
            { text: "function:myFunc() { }", correct: false },
            { text: "def myFunc() { }", correct: false },
        ]
    },
    
 {
        question: "Which of the following is the correct way to write an if statement?",
        answers: [
            { text: "if i = 5 { }", correct: false },
            { text: "fif (i == 5) { }", correct: true },
            { text: "if i == 5: { }", correct: false },
            { text: "if (i = 5) { }", correct: false }
        ]
    },
    {
        question: "What will this code output? console.log(3 * '2')",
        answers: [
            { text: 32, correct: false },
            { text: 6, correct: true },
            { text: "NaN", correct: false },
            { text: "undefined", correct: false }
        ]
    },
    {
        question: "Which of the following is the correct way to create an array?",
        answers: [
            { text: "let arr = (1,2,3)", correct: false },
            { text: "let arr = [1,2,3]", correct: true },
            { text: "let arr = {1,2,3}", correct: false },
            { text: "let arr = 1,2,3", correct: false }
        ]
    },
    {
        question: "Which of the following loops will execute at least once, even if the condition is false?",
        answers: [
            { text: "for loop", correct: false },
            { text: "while loop", correct: false },
            { text: "do...while loop", correct: true },
            { text: "None of the above", correct: false }
        ]
    },
    {
        question: "How do you access the first element of an array named fruits?",
        answers: [
            { text: "fruits(0)", correct: false },
            { text: "fruits[0]", correct: true },
            { text: "fruits{0}", correct: false },
            { text: "fruits.first", correct: false }
        ]
    }

];


const questionElement=document.getElementById("question");
const answersButtons=document.getElementById("answer-buttons");
const nextButton=document.getElementById("next-btn");

let currentQuestionIndex=0;
let score=0;
function startQuiz(){
    currentQuestionIndex=0;
    score=0;
    nextButton.innerHTML="next";
    showQuestion();


}
function showQuestion(){
    resetState();
    let currentQuestion=questions[currentQuestionIndex];
    let questionNo=currentQuestionIndex+1;
    questionElement.innerHTML=questionNo + "." +currentQuestion.question;

 
 currentQuestion.answers.forEach(answer => {
    const button=document.createElement("button");
    button.innerHTML=answer.text;
    button.classList.add("btn");
    answersButtons.appendChild(button);
    if(answer.correct){
        button.dataset.correct=answer.correct;
    }
    button.addEventListener("click",selectAnswer);


 });
}
function resetState(){
    nextButton.style.none="none";
    while(answersButtons.firstChild){
        answersButtons.removeChild(answersButtons.firstChild);
    }
}
function selectAnswer(e){
    const selectedBtn=e.target;
    const isCorrect=selectedBtn.dataset.correct=="true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{

        selectedBtn.classList.add("incorrect");
    }
    Array.from(answersButtons.children).forEach(button => {
        if(button.dataset.correct=="true"){
            button.classList.add("correct");

        }
        button.disabled=true;
        
        

        

    });
    nextButton.style.display="block";
}
function showScore(){
    resetState();
    questionElement.innerHTML=`you scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML="play again";
    nextButton.style.display="block";
}
function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex<questions.length){
        showQuestion();
    }else{
        showScore();
    }

}
nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex<questions.length){
        handleNextButton();

    }else{
        startQuiz();
    }
})
  startQuiz();