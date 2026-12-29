A locker holds `n` notes, and note `i` belongs to series `s[i]`. Exactly `k` notes are taken out. The **score** of the sample is `x · x`, where `x` is the number of **different** series among the `k` notes.

**Add up the score over all possible samples of `k` notes.** Samples are different if they use different notes, even when the series match. Print the sum modulo `1000000007`.

Write the function `totalScore(k, s)` (in Python and C: `total_score`).
