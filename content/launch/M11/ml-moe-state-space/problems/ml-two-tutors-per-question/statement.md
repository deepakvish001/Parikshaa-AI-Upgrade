A coaching centre has `E` tutors. Asking all of them for every question costs too much, so a small **router** scores the tutors and only the best `k` answer.

Question $i$ is a row $x_i$ of `d` numbers. Tutor $e$ gets the score

$$s_{ie} = \sum_{j} X_{ij} R_{je}$$

The `k` tutors with the largest scores are chosen. Their weights are the softmax of the **chosen scores only**, so the `k` weights add up to 1:

$$w_{ie} = \frac{\exp(s_{ie})}{\sum_{c \in \text{chosen}} \exp(s_{ic})}$$

Tutor $e$ answers with $x_i T_e$, a row of `m` numbers, where $T_e$ is the tutor's own `d` by `m` table. The final answer is the weighted sum of the chosen tutors' answers.

**Write `ask_tutors(X, R, T, k)`.** The shapes are `X` (n, d), `R` (d, E) and `T` (E, d, m). Return two arrays:

- the chosen tutors, shape (n, k), whole numbers from 0, the best score first. If scores are equal, the tutor with the **smaller number** comes first.
- the answers, shape (n, m).

Scores can be in the thousands, and the answers must still be right. Do not change the inputs. The program around your function reads the cases and prints the results.
