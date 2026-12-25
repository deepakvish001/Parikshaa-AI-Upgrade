A drama troupe has `n` actors, numbered by seniority (actor `1` is the most senior), and `m` costumes. You are given `k` pairs `(x, c)`: costume `c` fits actor `x`. A costume can be worn by at most one actor, and an actor wears at most one costume.

The manager's rules, in this order:

1. Dress **as many actors as possible**.
2. Among all such ways, actor `1` gets the smallest costume number he can get. Among the ways left, actor `2` gets the smallest number he can get, and so on. Having no costume is worse than any number.

**Find how many actors are dressed and which costume each actor wears.**

Write the function `castBySeniority(n, m, pairs)` (in Python and C: `cast_by_seniority`) that returns the list of costume numbers, with `0` for an actor without one.
