Beds are numbered `1` to `p - 1`, where `p` is a **prime**. There are `m` nurses. Nurse `i` starts at bed `b_i`, and from bed `x` goes next to bed `(x · a_i) mod p`, again and again without end. (`mod` is the remainder after division.) So the nurse visits `b_i · a_i^t mod p` for every `t = 0, 1, 2, …`.

**Count the beds that at least one nurse visits.** A bed visited by several nurses is counted once.

Write the function `bedsVisited(p, a, b)` (in Python and C: `beds_visited`) that returns the count.
