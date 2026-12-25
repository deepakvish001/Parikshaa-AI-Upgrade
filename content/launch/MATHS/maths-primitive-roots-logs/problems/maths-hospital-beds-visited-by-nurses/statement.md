A large hospital has beds numbered `1` to `p - 1`, where `p` is a **prime**. There are `m` night nurses. Nurse `i` starts at bed `b_i`. From bed `x` she goes next to bed `(x · a_i) mod p`, then moves on by the same rule, again and again, all night without end. (`mod` is the remainder after division. So she visits `b_i · a_i^t mod p` for every `t = 0, 1, 2, …`.)

**Count the beds that at least one nurse visits.** A bed visited by several nurses is counted once.

Write the function `bedsVisited(p, a, b)` (in Python and C: `beds_visited`) that returns the count.
