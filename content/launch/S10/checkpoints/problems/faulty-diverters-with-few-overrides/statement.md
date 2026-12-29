Find the smallest time within which the operator can surely get a bag from junction `1` to junction `n`.

- There are `m` one-way belts; belt `i` goes from `u` to `v` and takes `w` seconds.
- At a **working** junction the operator chooses the outgoing belt.
- At a **faulty** junction the diverter sends the bag down **any outgoing belt it likes**.
- The operator has `k` overrides. At a faulty junction, **before the diverter moves**, he may spend one and choose the belt. It is used up for that visit only.
- A bag at a junction with no outgoing belt, other than `n`, is stuck for ever. Reaching `n` ends the job.

**Find the smallest `T` such that he can surely reach `n` within `T` seconds, whatever faulty diverters do.** If he cannot make sure at all, answer `-1`.

Write the function `guaranteedTime(n, k, faulty, belts)` (in Python and C: `guaranteed_time`).
