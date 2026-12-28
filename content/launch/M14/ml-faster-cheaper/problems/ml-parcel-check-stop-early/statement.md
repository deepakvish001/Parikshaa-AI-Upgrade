The phone app of a parcel company decides if a parcel needs a hand check. It adds up points from `m` small questions. Question `j` has `k` possible answers, and answer `a` gives `points[j, a]` points, a whole number that may be negative. The score of a parcel is

$$S = \text{start} + \sum_{j=0}^{m-1} \text{points}[j, a_j]$$

The decision is `1` (hand check) if $S \ge 0$ and `0` otherwise.

Each question costs battery. So the app asks them one by one and **stops as soon as the questions still to come cannot change the decision**, whatever their answers are:

- stop with `1` if the score so far plus the **smallest** possible points of every question still to come is at least 0;
- stop with `0` if the score so far plus the **largest** possible points of every question still to come is below 0.

The app checks this before the first question too, so a parcel may need 0 questions. Any of the `k` answers is possible for every question.

The order is the same for all parcels. The **spread** of a question is its largest points minus its smallest. Questions go from the largest spread to the smallest; with equal spread the smaller index goes first.

**Write `settle_early(points, start, answers)`.** `points` is an integer array of shape `(m, k)`, `start` a whole number and `answers` an integer array of shape `(n, m)` with values from 0 to `k - 1`; column `j` belongs to question `j`. Return two arrays of length `n`: the decisions, and the number of questions asked for each parcel. Do not change the inputs.

The program around your function reads the cases and prints the results.
