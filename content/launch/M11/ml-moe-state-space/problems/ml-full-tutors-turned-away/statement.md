Each of `E` tutors has a fixed number of seats, so that all tutors work on tables of the same size. `n` questions arrive in order, and each wants `k` different tutors.

**Wishes.** Row $i$ of `S` holds the scores of question $i$. Its wishes are the `k` tutors with the largest scores, the best one first. Equal scores: the **smaller** tutor number first. The weights $w$ are the softmax of these `k` scores only.

**Seats.** Every tutor has the same number of seats, the whole number `percent * n * k / (100 * E)` rounded **up**. With `percent` = 100 there is just enough room if all wishes are spread evenly.

**Who gets a seat.** First all **first** wishes are handled, in the order of the questions. Then all second wishes, again from question 0 on, then the third ones, and so on. A wish gets a seat if its tutor still has one. If not, the wish is **dropped**. It is not passed on to another tutor.

**Answers.** Tutor $e$ answers question $i$ with $X_i \odot A_e + H_e$, where $\odot$ multiplies number by number and `X`, `A` and `H` have `d` columns. The answer of a question is the sum of $w$ times the tutor's answer over its seated wishes. The weights of the others are **not** shared out again, so a dropped wish simply adds nothing.

**Write `seat_questions(X, S, A, H, k, percent)`.** The shapes are `X` (n, d), `S` (n, E), `A` and `H` (E, d). Return four things:

- the number of seats of one tutor;
- the number of dropped wishes of each tutor, shape (E,);
- the numbers of the questions that got no seat at all, in rising order;
- the answers, shape (n, d).

Do not change the inputs. The program around your function reads the cases and prints the results.
