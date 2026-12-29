**For each question, print the total time, summed over sections `l` to `r`, during which each was slow from minute `0` to `t`.** A flyover has `n` sections, with no barrier at minute `0`.

There are `q` events, minutes never decreasing:

- `1 t l r`: a team puts one new barrier on every section `l` to `r`.
- `2 t k`: the team of event number `k` (an earlier event of type 1, chosen before) removes its barriers. Each team leaves at most once.
- `3 t l r`: a question.

A section with no barrier is open, with two or more closed, **with exactly one slow**. A state from minute `a` to `b` lasts `b − a` minutes.

Write `slowMinutes(n, events)` (in Python and C: `slow_minutes`) that returns the answers in order.
