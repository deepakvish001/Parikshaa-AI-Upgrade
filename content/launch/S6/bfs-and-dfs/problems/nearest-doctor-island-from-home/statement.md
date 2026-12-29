**Find the doctor island that needs the fewest rides from island `s`, and that number of rides.**

- There are `n` islands and `m` two-way ferries. One ferry trip is one ride.
- Doctors live on `k` of the islands, listed in `d`.
- If several doctor islands need the same fewest rides, choose the one with the **smallest number**.

If no doctor island can be reached, the answer is `-1`.

Write `nearestDoctor(n, u, v, s, d)` (in Python and C: `nearest_doctor`). Ferry `i` joins `u[i]` and `v[i]`.
