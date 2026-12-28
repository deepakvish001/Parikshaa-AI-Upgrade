A team measures how well a training recipe makes models that answer quiz questions. A small first study shows how much the scores vary, and where from. Then there is a fixed budget for the real study. How many quizzes, seeds and questions should it have?

### The first study

The recipe is run with `S` seeds, which gives `S` trained models. Each of them answers the same `D` quizzes, and each quiz has its own `I` questions. The score of the model with seed $s$ on question $i$ of quiz $d$ is

$$y_{dsi} = \mu + a_d + b_s + c_{ds} + q_{di} + e_{dsi}$$

Here $\mu$ is the number the team wants to know, a constant. All other terms are random, independent, with mean 0. Their variances are the five **parts**:

- $V_1$ for $a_d$: some quizzes are harder.
- $V_2$ for $b_s$: some seeds are luckier.
- $V_3$ for $c_{ds}$: a seed can suit one quiz.
- $V_4$ for $q_{di}$: some questions are harder, for every seed.
- $V_5$ for $e_{dsi}$: all the rest.

A bar and dots show a mean: $\bar{y}_{d\cdot\cdot}$ is the mean of quiz $d$ over all seeds and questions, $\bar{y}$ the mean of the whole table. Each of these five sums runs over **all** `D · S · I` scores:

$$T_1 = \sum (\bar{y}_{d\cdot\cdot} - \bar{y})^2 \qquad T_2 = \sum (\bar{y}_{\cdot s\cdot} - \bar{y})^2 \qquad T_3 = \sum (\bar{y}_{ds\cdot} - \bar{y}_{d\cdot\cdot} - \bar{y}_{\cdot s\cdot} + \bar{y})^2$$

$$T_4 = \sum (\bar{y}_{d\cdot i} - \bar{y}_{d\cdot\cdot})^2 \qquad T_5 = \sum (y_{dsi} - \bar{y}_{ds\cdot} - \bar{y}_{d\cdot i} + \bar{y}_{d\cdot\cdot})^2$$

Under the model, the expected value of each sum depends on the five variances and on `D`, `S`, `I`. The **estimates** of $V_1, \dots, V_5$ are the five numbers for which all five expected values are equal to the sums of the table. An estimate can come out negative. Report it as it is.

### The real study

It will have $D'$ new quizzes, $S'$ new seeds and $I'$ new questions in each quiz, whole numbers of at least 1, in the same design. Its result is the mean of all its scores. It costs

$$D' \cdot \text{quiz} + S' \cdot \text{seed} + D' \cdot I' \cdot \text{question} + D' \cdot S' \cdot I' \cdot \text{answer}$$

rupees, which may not pass `budget`. The **error** is the standard deviation of this mean around $\mu$, computed with the estimates; a negative estimate counts as 0 here.

**Write two functions:**

- `parts(y)` takes an array of shape `(D, S, I)` and returns the five estimates.
- `best_split(y, quiz, seed, question, answer, budget)` uses `parts` and returns the smallest error the budget allows, and one split `D'`, `S'`, `I'` that reaches it. If several do, any of them is accepted.

Do not change the inputs. The program around your functions reads the cases and prints the results.
