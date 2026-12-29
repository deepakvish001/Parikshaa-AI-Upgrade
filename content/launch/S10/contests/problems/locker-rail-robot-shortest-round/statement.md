A robot on a straight rail must visit every locker that holds a parcel. Find the expected length of its shortest walk.

- The robot starts at its dock, at point `s`.
- There are `n` lockers. Locker `i` is at point `x[i]` and holds a parcel with probability `p[i]` percent, independently of the others.
- At the start the robot learns which lockers hold a parcel, and visits all of them **walking as little as possible**.
- It may stop wherever it takes the last parcel; it does not have to come back.
- Moving from point `a` to point `b` costs `|a - b|`.

**Find the expected length of the walk**, modulo `998244353`. Write it as a fraction `P / Q` and print `P · Q^(-1)` modulo `998244353`, where `Q^(-1)` is the modular inverse of `Q`.

Write the function `expectedWalk(n, s, x, p)` (in Python and C: `expected_walk`) that returns this number.
