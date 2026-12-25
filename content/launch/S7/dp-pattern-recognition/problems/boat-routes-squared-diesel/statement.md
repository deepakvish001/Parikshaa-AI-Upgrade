A fishing boat goes from harbour `1` to fishing ground `n`. On the way there are buoys, numbered in the direction of the current. The boat can only use `m` marked channels, and channel `(u, v, w)` goes **one way** from point `u` to point `v` with `u < v`. It is `w` kilometres long.

A **route** is a chain of channels from point `1` to point `n`. Two routes are different if they use a different channel at any step. The engine is greedy: a route of total length `L` kilometres needs `L²` millilitres of diesel.

The cooperative wants to try every route once.

**Find the total diesel for all routes together, modulo `1000000007`.** If there is no route, the answer is `0`.

Write the function `dieselSum(n, channels)` (in Python and C: `diesel_sum`) that returns it.
