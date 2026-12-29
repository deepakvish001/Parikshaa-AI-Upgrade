**Find the fewest rides Meena needs to get from island `1` to the fair on island `t`.** If no chain of ferries reaches island `t`, the answer is `-1`.

- There are `n` islands and `m` ferries.
- A ferry joins two islands and runs in both directions. Going from one to the other is one **ride**.

Write `fewestRides(n, u, v, t)` (in Python and C: `fewest_rides`). Ferry `i` joins `u[i]` and `v[i]`.
