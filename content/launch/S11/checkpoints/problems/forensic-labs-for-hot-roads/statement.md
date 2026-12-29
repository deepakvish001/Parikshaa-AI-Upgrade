For every `k` from `1` to `n`, place labs in `k` police stations so that the total damage is as small as possible.

- `n` stations are joined by `m` two-way roads, and you can travel between any two stations. Road `j` joins `a[j]` and `b[j]` and has **heat** `w[j]`. There may be several roads between two stations, and a road may lead back to its start.
- Every station sends one sample to a lab by any route. The sample's damage is the heat of the **hottest single road** on the route; length does not matter.
- So each station picks the lab and route that make this damage as small as possible. A station with its own lab has damage `0`.

Each `k` is chosen on its own.

Write the function `labDamage(n, a, b, w)` (in Python and C: `lab_damage`). **Return the `n` smallest total damages, for `k = 1` to `n`.**
