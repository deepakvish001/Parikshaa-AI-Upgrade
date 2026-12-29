Add up the square of the length of every path from point `1` to point `n` in a one-way network.

There are `m` channels, and channel `(u, v, w)` goes **one way** from point `u` to point `v` with `u < v`. It is `w` kilometres long.

A **route** is a chain of channels from point `1` to point `n`. Two routes are different if they use a different channel at any step. A route of total length `L` kilometres needs `L²` millilitres of diesel.

**Return the total diesel for all routes together, modulo `1000000007`.** If there is no route, the answer is `0`.

Write the function `dieselSum(n, channels)` (in Python and C: `diesel_sum`) that returns it.
