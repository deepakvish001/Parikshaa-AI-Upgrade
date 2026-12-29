For each question, pick the junction where all parcels of a branch can be collected at the smallest cost.

- The junctions form a tree of `n` nodes. Junction `1` is the intake. Every other junction `i` has a parent `par[i]`, nearer to the intake. Junction `i` has `w[i]` parcels.
- The **branch** of `v` is `v` with all junctions below it.

You get `q` independent questions `(v, u)`. All parcels in the branch of `v` must go to one junction. If `u` is not `0`, the branch of `u` (inside the branch of `v`, `u ≠ v`) is shut: its parcels are ignored and it cannot be the meeting place.

The cost of meeting junction `m` is the sum, over all counted parcels, of the number of belts between the parcel and `m`.

**Find the meeting junction with the smallest cost.** On a tie take the one with the fewest belts from `v`. It must be in the branch of `v` and not in the shut branch.

Write the function `meetingJunctions(n, q, par, w, v, u)` (in Python and C: `meeting_junctions`) that returns the `q` answers in order.
