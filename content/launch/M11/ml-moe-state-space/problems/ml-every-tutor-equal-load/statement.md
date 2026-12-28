A coaching app has `E` tutors and `n` questions. A router has given every pair a score: `S[i, e]` says how well tutor $e$ suits question $i$. Scores are whole numbers and may be negative.

Every question goes to **exactly one** tutor, and no tutor takes more than `cap` questions. There is always enough room: `cap * E` is at least `n`.

$$\text{total} = \sum_i S_{i,\ \text{seat}_i}$$

**Write `best_seats(S, cap)`.** `S` is an integer array of shape (n, E). Return an integer array `seat` of length `n`, the tutor of each question, numbered from 0, so that the total is **as large as possible**. If several answers reach the largest total, return any of them. Do not change the input.

Letting each question pick its best free tutor in turn is not good enough: an early question can take a place that a later one needs far more.

There are few tutors, at most 8, but up to 2000 questions.

The program around your function reads the cases and prints the result.
