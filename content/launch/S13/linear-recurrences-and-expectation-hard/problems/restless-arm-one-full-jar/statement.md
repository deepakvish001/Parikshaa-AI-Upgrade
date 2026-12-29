**Find the expected number of moves until all `n` beads are in one jar, modulo `998244353`.** There are `m` jars; jar `j` has `b[j]` beads, `n` in all.

Every second an arm makes one move:

- it takes one of the `n` beads, each with probability `1/n`, and
- drops it into jar `j` with probability `w[j] / (w[1] + ... + w[m])`, independent of the past. This can be the jar it came from.

It stops as soon as **all `n` beads are in one jar**, whichever jar that is.

For an expected value `X/Y` in lowest terms print `X · Y^(-1) mod 998244353`, where `Y^(-1)` is the inverse of `Y` modulo `998244353`. In all tests it exists.

Write `expectedMoves(width, beads)` (in Python and C: `expected_moves`) that returns this number.
