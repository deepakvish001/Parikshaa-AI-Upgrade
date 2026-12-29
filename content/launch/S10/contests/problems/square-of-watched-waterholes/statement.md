Find the expected value of `W · W`, where `W` is the number of watched waterholes.

- `n` waterholes are in a line, numbered `1` to `n`. There are `m` patrols.
- Patrol `i` watches every waterhole from `l_i` to `r_i`, but happens only with probability `p_i` percent, independently of the others.
- A waterhole is **watched** if at least one patrol that happens covers it. With `W` watched, the grant is `W · W` coins.

**Find the expected value of the grant.** It is a fraction `a / b`; print `a · b^(-1)` modulo `998244353`, where `b^(-1)` is the inverse of `b` for this modulus. The inverse always exists here.

Write the function `expectedGrant(n, patrols)` (in Python and C: `expected_grant`) that returns this number.
