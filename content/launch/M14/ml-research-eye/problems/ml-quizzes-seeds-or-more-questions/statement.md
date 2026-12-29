From a small pilot study, estimate where score variation comes from, then choose the number of quizzes, seeds and questions that gives the smallest error within a budget.

**Write two functions:**

- `parts(y)`: `y` `(D, S, I)`; return the five estimates.
- `best_split(y, quiz, seed, question, answer, budget)` uses `parts`; return the smallest error and one split `D'`, `S'`, `I'` reaching it (any if several).

`S` seeds give `S` models, each answering the same `D` quizzes with `I` questions each:

$$y_{dsi} = \mu + a_d + b_s + c_{ds} + q_{di} + e_{dsi}$$

$\mu$ is constant; the rest are random, independent, mean 0, with variances $V_1$ ($a_d$, quiz), $V_2$ ($b_s$, seed), $V_3$ ($c_{ds}$), $V_4$ ($q_{di}$, question), $V_5$ ($e_{dsi}$). Dots mean averages; each sum is over all `D · S · I` scores:

$$T_1 = \sum (\bar{y}_{d\cdot\cdot} - \bar{y})^2 \qquad T_2 = \sum (\bar{y}_{\cdot s\cdot} - \bar{y})^2 \qquad T_3 = \sum (\bar{y}_{ds\cdot} - \bar{y}_{d\cdot\cdot} - \bar{y}_{\cdot s\cdot} + \bar{y})^2$$

$$T_4 = \sum (\bar{y}_{d\cdot i} - \bar{y}_{d\cdot\cdot})^2 \qquad T_5 = \sum (y_{dsi} - \bar{y}_{ds\cdot} - \bar{y}_{d\cdot i} + \bar{y}_{d\cdot\cdot})^2$$

The **estimates** of $V_1, \dots, V_5$ make all five expected sums equal the table's; report negatives as they are.

The real study has new $D'$, $S'$, $I'$ (whole numbers of at least 1, in the same design); the result is the mean of all scores, and it costs

$$D' \cdot \text{quiz} + S' \cdot \text{seed} + D' \cdot I' \cdot \text{question} + D' \cdot S' \cdot I' \cdot \text{answer}$$

at most `budget`. The **error** is the standard deviation of that mean around $\mu$, using the estimates, negatives counted as 0. Do not change the inputs.
