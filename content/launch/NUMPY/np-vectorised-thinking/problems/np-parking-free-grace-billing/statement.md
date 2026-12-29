**Write `paid_minutes(come, go, g, a, b)`** that returns an integer array of `q` answers: **how many paid car-minutes fall between minute `a` and minute `b`?** `a` and `b` are arrays with one entry per question.

- Car `i` came in at minute `come[i]` and left at minute `go[i]`; there are `n` cars.
- The first `g` minutes of **every** stay are free, so a car is paid for from `come[i] + g` up to `go[i]`, and not at all if it left by then.
- Two cars paid for during the same minute count as 2.

`n` and `q` are large: a Python loop over cars for every question is too slow.
