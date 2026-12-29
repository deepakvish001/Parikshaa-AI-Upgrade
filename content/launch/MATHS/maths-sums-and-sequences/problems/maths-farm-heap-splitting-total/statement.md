**Find `E(l) + E(l+1) + ... + E(r)`, modulo `1000000007`**, where `E(m)` is the total minutes for a heap of `m` mangoes:

- A heap with `1` mango takes `0` minutes.
- A heap with `m` mangoes, `m ≥ 2`, takes `m` minutes to weigh, then is split into heaps of `floor(m/2)` and `ceil(m/2)` mangoes, each handled the same way.

`floor(x)` is `x` rounded down and `ceil(x)` is `x` rounded up. For example `E(3) = 3 + E(1) + E(2) = 5`. Answer `t` such questions.

Write the function `totalMinutes(l, r)` (in Python and C: `total_minutes`) that returns this value.
