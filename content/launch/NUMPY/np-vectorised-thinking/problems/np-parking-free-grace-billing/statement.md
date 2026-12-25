A parking lot has the record of `n` cars: car `i` came in at minute `come[i]` and left at minute `go[i]`. The first `g` minutes of **every** stay are free. So a car is paid for from minute `come[i] + g` up to `go[i]`, and not at all if it left by then.

The manager asks `q` questions: **how many paid car-minutes fall between minute `a` and minute `b`?** Two cars paid for during the same minute count as 2.

**Write `paid_minutes(come, go, g, a, b)`.** `a` and `b` are arrays with one entry per question. Return an integer array of the `q` answers. `n` and `q` are large: a Python loop over cars for every question is too slow.
