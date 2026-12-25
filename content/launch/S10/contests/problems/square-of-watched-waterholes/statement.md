There are `n` waterholes in a line, numbered `1` to `n`. The rangers have planned `m` patrols. Patrol `i` watches every waterhole from `l_i` to `r_i`, but it actually happens only with probability `p_i` percent. Patrols happen or fail independently of each other.

A waterhole is **watched** if at least one patrol that happens covers it. If `W` waterholes are watched, the reserve receives a grant of `W · W` coins.

**Find the expected value of the grant.** It is a fraction `a / b`; print `a · b^(-1)` modulo `998244353`, where `b^(-1)` is the inverse of `b` for this modulus. The inverse always exists here.

Write the function `expectedGrant(n, patrols)` (in Python and C: `expected_grant`) that returns this number.
