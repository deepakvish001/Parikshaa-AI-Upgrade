A pickup robot waits at its dock, at point `s` of a straight rail. Along the rail there are `n` lockers. Locker `i` is at point `x[i]`, and today it holds a parcel with probability `p[i]` percent, independently of the other lockers.

At the start of the run the robot learns which lockers hold a parcel. It then visits all of them, **walking as little as possible**. It starts at the dock and may stop wherever it takes the last parcel: it does not have to come back. Moving from point `a` to point `b` costs `|a - b|`.

**Find the expected length of the robot's walk**, modulo `998244353`.

The expected value can be written as a fraction `P / Q`. Print `P · Q^(-1)` modulo `998244353`, where `Q^(-1)` is the modular inverse of `Q`.

Write the function `expectedWalk(n, s, x, p)` (in Python and C: `expected_walk`) that returns this number.
