A bank has `n` loans. Loan `i` is **open** on every day from `l[i]` to `r[i]`, both included. An auditor picks exactly `k` of the loans. For that pick, a day is **busy** if at least one picked loan is open on it.

A **busy stretch** is a longest run of busy days with no free day inside. So loans open on days `1..2` and `3..4` give one stretch, because there is no free day between them.

**Add up the number of busy stretches over all possible picks of `k` loans.** Two picks are different if they use different loan numbers, even if the loans have the same days. Print the sum modulo `1000000007`.

Write the function `totalStretches(n, k, l, r)` (in Python and C: `total_stretches`).
