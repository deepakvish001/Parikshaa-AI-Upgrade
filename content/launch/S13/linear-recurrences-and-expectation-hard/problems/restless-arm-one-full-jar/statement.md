In a bead lab there are `m` jars. Jar `j` has `b[j]` beads, and all jars together have `n` beads. A sorting arm is broken: it never rests and it does not sort. Every second it makes one move:

- it takes one of the `n` beads, each with the same probability `1/n`, and
- it drops this bead into a jar. Wide jars are hit more often: it is jar `j` with probability `w[j] / (w[1] + ... + w[m])`, whatever happened before. It can also be the jar the bead came from.

The arm is switched off as soon as **all `n` beads are in one jar**. It does not matter which jar this is.

**Find the expected number of moves until the arm is switched off, modulo `998244353`.** The expected value is a fraction `X/Y` in lowest terms; print `X · Y^(-1) mod 998244353`, where `Y^(-1)` is the inverse of `Y` modulo `998244353`. In all tests the inverse exists.

Write the function `expectedMoves(width, beads)` (in Python and C: `expected_moves`) that returns this number.
