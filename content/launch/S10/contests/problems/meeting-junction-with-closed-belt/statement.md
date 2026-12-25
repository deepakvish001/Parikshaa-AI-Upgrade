The sorting belts of a courier hub form a tree with `n` junctions. Junction `1` is the intake. Every other junction `i` is joined by one belt to its parent `par[i]`, which is nearer to the intake. Junction `i` has `w[i]` parcels waiting. The **branch** of `v` is `v` together with all junctions below it.

You get `q` independent questions `(v, u)`. All parcels in the branch of `v` must be collected at one junction. If `u` is not `0`, the branch of `u` (inside the branch of `v`, and `u ≠ v`) is shut for repair: its parcels are ignored, and it cannot be the meeting place. The cost of a meeting junction `m` is the sum, over all counted parcels, of the number of belts between the parcel and `m`.

**For each question, find the meeting junction with the smallest cost.** If several have the smallest cost, take the one with the fewest belts from `v`. The meeting junction must be in the branch of `v` and not in the shut branch.

Write the function `meetingJunctions(n, q, par, w, v, u)` (in Python and C: `meeting_junctions`) that returns the `q` answers in order.
