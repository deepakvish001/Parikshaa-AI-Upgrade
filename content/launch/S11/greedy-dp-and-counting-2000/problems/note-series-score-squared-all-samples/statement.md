A bank locker holds `n` currency notes. Note `i` belongs to the series `s[i]`. An auditor takes out exactly `k` notes. The **score** of this sample is `x · x`, where `x` is the number of **different** series among the `k` notes.

**Add up the score over all possible samples of `k` notes.** Two samples are different if they use different notes, even when the series match. Print the sum modulo `1000000007`.

Write the function `totalScore(k, s)` (in Python and C: `total_score`).
