A parcel's decision is a sum of points from `m` questions. Ask questions one at a time and stop once the decision can no longer change.

**Write `settle_early(points, start, answers)`.** `points` `(m, k)` integers: answer `a` of question `j` gives `points[j, a]` (may be negative). `start` is a whole number. `answers` `(n, m)`, values 0 to `k - 1`; column `j` is question `j`.

$$S = \text{start} + \sum_{j=0}^{m-1} \text{points}[j, a_j]$$

Decision `1` if $S \ge 0$, else `0`.

Stop, whatever the remaining answers (any of the `k` is possible):

- with `1` if score so far plus the **smallest** possible points of all remaining questions is at least 0;
- with `0` if score so far plus the **largest** possible points of all remaining questions is below 0.

Check this before the first question too, so a parcel may need 0 questions.

Order, same for all parcels: by **spread** (a question's largest minus smallest points), largest first; equal spread: smaller index.

**Return two arrays of length `n`:** the decisions, and the number of questions asked per parcel. Do not change the inputs.
