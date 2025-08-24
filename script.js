const questions = [
    {
        question: "¿Cuál ha sido identificado como el principal motor del agotamiento de los acuíferos en Chile Central, según estudios recientes?",
        options: [
            "El principal motor es la sobreexplotación de aguas subterráneas, que ha aumentado 1680% entre 1970 y 2020.",
            "El factor dominante es la Megasequía, que ha reducido drásticamente la recarga de los acuíferos.",
            "La falta de tecnología moderna para la extracción ha limitado la disponibilidad de agua.",
            "El cambio en los patrones de lluvia ha causado una disminución natural de los niveles freáticos."
        ],
        answer: "El principal motor es la sobreexplotación de aguas subterráneas, que ha aumentado 1680% entre 1970 y 2020.",
        explanation: "El principal motor del agotamiento de los acuíferos en Chile Central es la sobreexplotación, que se ha manifestado mucho antes del inicio de la Megasequía. Un análisis de 26,065 derechos de agua y 222 pozos de observación reveló un aumento del 1680% en la extracción autorizada entre 1970 y 2020. La disminución de los niveles de agua subterránea se correlaciona fuertemente con el bombeo, no con los cambios en la precipitación."
    },
    {
        question: "¿Cómo ha contribuido el Código de Aguas de 1981 a la problemática de la sobreexplotación de las aguas subterráneas y la desigualdad en Chile?",
        options: [
            "Permitió que el agua fuera un bien público y regulado por el Estado, evitando la sobreexplotación.",
            "Priorizó el uso del agua para la agricultura de subsistencia, beneficiando a las comunidades locales.",
            "Al establecer un modelo donde el agua es privada, perpetua y comercializable, ha priorizado la oferta sobre la demanda y favorecido a quienes tienen más recursos, generando desigualdad.",
            "El Código de 1981 prohibió la perforación de pozos profundos sin una revisión previa."
        ],
        answer: "Al establecer un modelo donde el agua es privada, perpetua y comercializable, ha priorizado la oferta sobre la demanda y ha favorecido a quienes tienen más recursos, generando desigualdad.",
        explanation: "El Código de Aguas de 1981 estableció que el agua es un bien privado, con derechos perpetuos y comercializables, lo que ha priorizado la oferta de agua sobre la regulación de la demanda. Esto ha permitido un aumento en las extracciones y ha favorecido a los actores económicamente ventajosos, quienes pueden perforar pozos más profundos, dejando a las comunidades pobres sin acceso."
    },
    {
        question: "¿Cuál ha sido la tendencia en la extracción autorizada de aguas subterráneas en Chile Central entre 1970 y 2020?",
        options: [
            "Ha disminuido debido a las restricciones legales y la conciencia ambiental.",
            "Ha permanecido relativamente estable, sin cambios significativos.",
            "Ha mostrado un crecimiento alarmante, aumentando en un 1680% y provocando un declive sostenido de los niveles freáticos desde finales de la década de 1980.",
            "La extracción se ha intensificado únicamente a partir de la Megasequía de 2010."
        ],
        answer: "Ha mostrado un crecimiento alarmante, aumentando en un 1680% y provocando un declive sostenido de los niveles freáticos desde finales de la década de 1980.",
        explanation: "La extracción autorizada de aguas subterráneas (EAS) en Chile Central ha crecido en un 1680% de 498 hm³ en 1970 a 8883 hm³ en 2020. Esta intensificación ha provocado un declive sostenido de los niveles de agua subterránea desde finales de la década de 1980."
    },
    {
        question: "¿Cómo distingue la investigación científica la sobreexplotación de los efectos de la sequía como causa principal del agotamiento de acuíferos?",
        options: [
            "La investigación se basa únicamente en datos de precipitación para determinar la causa.",
            "Encontró una correlación pobre entre la sequía y los niveles de agua, pero una fuerte correlación positiva entre el aumento de la extracción y el declive freático, tanto antes como durante la sequía.",
            "Concluyó que la sequía es el único factor determinante del agotamiento.",
            "El estudio no pudo diferenciar entre los efectos de la sequía y la sobreexplotación."
        ],
        answer: "Encontró una correlación pobre entre la sequía y los niveles de agua, pero una fuerte correlación positiva entre el aumento de la extracción y el declive freático, tanto antes como durante la sequía.",
        explanation: "La investigación de Taucare 2024 encontró una fuerte correlación entre el aumento de la extracción de aguas subterráneas (EAS) y el declive de los niveles freáticos. En contraste, la correlación entre el Índice Estandarizado de Precipitación (SPI-12) y los niveles de agua subterránea fue pobre y estadísticamente poco fiable. Esto demuestra que la presión antropogénica es el principal motor del agotamiento."
    },
    {
        question: "¿Qué consecuencias sociales directas y desigualdades ha generado la profundización de los niveles de agua subterránea en Chile Central?",
        options: [
            "Ha mejorado el acceso al agua para todos los habitantes, ya que hay más agua disponible en niveles más profundos.",
            "Ha generado una mayor conciencia sobre la necesidad de ahorrar agua en toda la población.",
            "Ha hecho que la perforación de nuevos pozos y el bombeo sean prohibitivamente caros, permitiendo el acceso solo a quienes tienen mayores recursos económicos, dejando a las comunidades pobres sin agua y dependientes de camiones aljibe.",
            "No ha tenido un impacto significativo en la población, ya que las extracciones son principalmente para la industria."
        ],
        answer: "Ha hecho que la perforación de nuevos pozos y el bombeo sean prohibitivamente caros, permitiendo el acceso solo a quienes tienen mayores recursos económicos, dejando a las comunidades pobres sin agua y dependientes de camiones aljibe.",
        explanation: "La profundización de los niveles freáticos ha encarecido el acceso al agua, ya que la perforación y el bombeo son más costosos. Esto ha creado una situación de desigualdad, donde las comunidades de bajos ingresos no pueden permitirse acceder al recurso, mientras que los actores económicamente ventajosos sí pueden hacerlo, dejando a las primeras con pozos secos o dependientes del suministro de camiones aljibe."
    },
    {
        question: "¿De qué manera la ciencia puede orientar una gobernanza sostenible y resiliente de los recursos hídricos subterráneos en Chile?",
        options: [
            "Limitándose a la publicación de estudios teóricos, sin involucrarse en la gestión.",
            "Proporcionando un diagnóstico preciso y una comprensión profunda de los sistemas hidrogeológicos para proteger áreas de recarga, establecer redes de monitoreo y sustentar la revisión de derechos de agua.",
            "Dictando las leyes y políticas sin considerar la opinión de los actores locales.",
            "La ciencia no tiene un papel relevante en la gestión del agua, que es un tema puramente legal."
        ],
        answer: "Proporcionando un diagnóstico preciso y una comprensión profunda de los sistemas hidrogeológicos para proteger áreas de recarga, establecer redes de monitoreo y sustentar la revisión de derechos de agua.",
        explanation: "La ciencia es indispensable para una gobernanza sostenible al proporcionar un diagnóstico preciso. Esto implica identificar y proteger áreas de recarga, establecer redes de monitoreo robustas, desarrollar modelos numéricos y sustentar la necesidad de revisar los derechos de agua para que las políticas de gestión se alineen con la realidad hidroclimática del país."
    },
    {
        question: "¿Cuál es el papel de la participación comunitaria en la implementación de soluciones prácticas para la escasez hídrica, con ejemplos relacionados con el agua subterránea?",
        options: [
            "La participación comunitaria no es necesaria, ya que las soluciones deben ser implementadas por el gobierno central.",
            "La participación es fundamental, con ejemplos como el reciclaje de aguas grises en Cerrillos de Tamaya, el manejo eficiente del agua en granjas familiares y la instalación de atrapanieblas con mano de obra local, lo que fomenta la apropiación de las soluciones.",
            "Se limita a la recolección de agua de lluvia, sin afectar los recursos subterráneos.",
            "La comunidad solo puede proveer mano de obra no calificada para grandes proyectos."
        ],
        answer: "La participación es fundamental, con ejemplos como el reciclaje de aguas grises en Cerrillos de Tamaya, el manejo eficiente del agua en granjas familiares y la instalación de atrapanieblas con mano de obra local, lo que fomenta la apropiación de las soluciones.",
        explanation: "La participación comunitaria es fundamental para la implementación exitosa de soluciones locales. Ejemplos como el reciclaje de aguas grises en Cerrillos de Tamaya, el uso de lombricultura y energía solar en granjas familiares y la instalación de atrapanieblas con la colaboración de la comunidad demuestran que la apropiación local de estas soluciones es clave para su éxito y sostenibilidad."
    },
    {
        question: "¿Cómo contribuye la educación, especialmente entre los niños, a abordar la escasez de agua?",
        options: [
            "La educación no es relevante, ya que el problema es de infraestructura, no de conciencia.",
            "Enseña a los niños a cosechar, reciclar agua, fertilizar la tierra y sembrar en huertos escolares, transformando los patios y logrando ahorros significativos, además de generar conciencia sobre un recurso 'invisible' como el agua subterránea.",
            "Se enfoca solo en la teoría y no en la práctica, por lo que no tiene un impacto real.",
            "Solo es útil en áreas urbanas donde no hay problemas de sequía."
        ],
        answer: "Enseña a los niños a cosechar, reciclar agua, fertilizar la tierra y sembrar en huertos escolares, transformando los patios y logrando ahorros significativos, además de generar conciencia sobre un recurso 'invisible' como el agua subterránea.",
        explanation: "La educación es crucial para fomentar una cultura de conservación. Iniciativas como las de 'Un Alto en el Desierto' han enseñado a miles de niños a cosechar y reciclar agua, fertilizar la tierra y sembrar en huertos escolares. Este aprendizaje práctico les dota de habilidades y una mayor conciencia sobre la escasez, especialmente para recursos 'invisibles' como el agua subterránea."
    },
    {
        question: "¿Cuáles son algunas estrategias innovadoras y sostenibles implementadas por individuos o comunidades para reducir el consumo de agua o aumentar su disponibilidad, que impactan la presión sobre el agua subterránea?",
        options: [
            "Solo las grandes represas y proyectos de desalinización a nivel estatal.",
            "La agricultura de baja demanda hídrica con lombricultura y riego por goteo, el reciclaje de aguas grises para riego y la instalación de atrapanieblas para capturar agua de la niebla, reduciendo la presión sobre los acuíferos.",
            "El uso de más bombas para extraer agua de mayores profundidades.",
            "Aumentar el número de pozos en una cuenca para satisfacer la demanda creciente."
        ],
        answer: "La agricultura de baja demanda hídrica con lombricultura y riego por goteo, el reciclaje de aguas grises para riego y la instalación de atrapanieblas para capturar agua de la niebla, reduciendo la presión sobre los acuíferos.",
        explanation: "Las estrategias innovadoras incluyen la agricultura de baja demanda hídrica, que usa lombricultura para retener humedad; el reciclaje de aguas grises para regar cultivos y alimentar las napas; y los atrapanieblas, que capturan agua de la niebla, ofreciendo fuentes de agua alternativas y reduciendo la presión sobre los acuíferos."
    },
    {
        question: "¿Qué cambios se han producido o se proponen en la legislación hídrica chilena, específicamente en el Código de Aguas, para abordar la sobreexplotación de las aguas subterráneas?",
        options: [
            "La reforma de 2022 eliminó todos los derechos de agua existentes y creó un sistema de acceso universal.",
            "En 2022 se aprobó una reforma que establece que los nuevos derechos de agua ya no serán perpetuos, aunque la ciencia sugiere que los derechos existentes también deberían ser revisables. Se ha intentado ordenar el monitoreo de extracciones, aunque se enfatiza la necesidad de una red profesional.",
            "No ha habido cambios significativos en la legislación desde 1981.",
            "Las nuevas leyes restringen completamente la extracción de agua subterránea para cualquier uso."
        ],
        answer: "En 2022 se aprobó una reforma que establece que los nuevos derechos de agua ya no serán perpetuos, aunque la ciencia sugiere que los derechos existentes también deberían ser revisables. Se ha intentado ordenar el monitoreo de extracciones, aunque se enfatiza la necesidad de una red profesional.",
        explanation: "En 2022, el Congreso chileno aprobó una reforma al Código de Aguas (Ley no. 21,435) que establece que los nuevos derechos de agua ya no serán perpetuos. Sin embargo, la investigación científica sugiere que los derechos existentes también deberían ser revisables, especialmente en periodos de sequía. Además, se ha intentado ordenar el monitoreo de extracciones, destacando la necesidad de una red profesional para su correcta gestión."
    }
];

// Elementos del DOM
const quizQuestionEl = document.getElementById('quiz-question');
const quizOptionsEl = document.getElementById('quiz-options');
const nextBtn = document.getElementById('next-btn');
const quizProgressEl = document.getElementById('quiz-progress');
const quizResultEl = document.getElementById('quiz-result');

let currentQuestionIndex = 0;

/**
 * Muestra la pregunta actual y sus opciones.
 */
function showQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    quizQuestionEl.innerHTML = currentQuestion.question;
    quizProgressEl.textContent = `Pregunta ${currentQuestionIndex + 1} de ${questions.length}`;

    // Desordenar opciones para que no siempre estén en el mismo orden
    const shuffledOptions = shuffleArray(currentQuestion.options);

    shuffledOptions.forEach(option => {
        const button = document.createElement('button');
        button.innerHTML = option;
        button.classList.add('option-btn');
        quizOptionsEl.appendChild(button);
        button.addEventListener('click', () => selectAnswer(button, option));
    });
}

/**
 * Baraja un array de forma aleatoria.
 * @param {Array} array - El array a barajar.
 * @returns {Array} - El array barajado.
 */
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

/**
 * Reinicia el estado del quiz para la siguiente pregunta.
 */
function resetState() {
    nextBtn.style.display = 'none';
    quizResultEl.textContent = '';
    quizOptionsEl.innerHTML = '';
}

/**
 * Maneja la selección de una respuesta.
 * @param {HTMLElement} selectedButton - El botón que fue seleccionado.
 * @param {string} selectedOption - La opción de respuesta seleccionada.
 */
function selectAnswer(selectedButton, selectedOption) {
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedOption === currentQuestion.answer;

    // Desactivar todos los botones de opción
    Array.from(quizOptionsEl.children).forEach(button => {
        button.disabled = true;
        button.classList.add('disabled');
    });

    if (isCorrect) {
        selectedButton.classList.add('correct');
        quizResultEl.innerHTML = `¡Correcto! ✅`;
    } else {
        selectedButton.classList.add('incorrect');
        // Mostrar la respuesta correcta
        Array.from(quizOptionsEl.children).forEach(button => {
            if (button.innerHTML === currentQuestion.answer) {
                button.classList.add('correct');
            }
        });
        quizResultEl.innerHTML = `Incorrecto. ❌`;
    }

    // Mostrar la explicación
    const explanationDiv = document.createElement('div');
    explanationDiv.classList.add('quiz-explanation');
    explanationDiv.innerHTML = `<h4>Explicación:</h4><p>${currentQuestion.explanation}</p>`;
    quizOptionsEl.appendChild(explanationDiv);

    nextBtn.style.display = 'block';
}

/**
 * Pasa a la siguiente pregunta o finaliza el quiz.
 */
function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        endQuiz();
    }
}

/**
 * Finaliza el quiz y muestra un mensaje de finalización.
 */
function endQuiz() {
    resetState();
    quizQuestionEl.innerHTML = "¡Has completado el quiz! 🎉";
    quizOptionsEl.innerHTML = "<p>Gracias por participar y aprender sobre la escasez hídrica en Chile.</p>";
    quizResultEl.textContent = "";
    quizProgressEl.textContent = "";
    nextBtn.textContent = "Volver a jugar";
    nextBtn.style.display = 'block';
    nextBtn.addEventListener('click', restartQuiz);
}

/**
 * Reinicia el quiz al estado inicial.
 */
function restartQuiz() {
    currentQuestionIndex = 0;
    nextBtn.textContent = "Siguiente";
    showQuestion();
}

nextBtn.addEventListener('click', handleNextButton);

// Iniciar el quiz
showQuestion();