**Find the expected number of beads strung until the wanted pattern appears at the end, modulo `998244353`.** There are `m` colours, `1` to `m`, and two boxes `A` and `B`, whose colour mix never changes.

Bead number 1 comes from box `A`, bead 2 from box `B`, bead 3 from `A`, and so on. A bead from `A` has colour `c` with probability `a[c] / (a[1] + ... + a[m])`; from `B` with probability `b[c] / (b[1] + ... + b[m])`. All draws are independent.

The machine stops as soon as the last `n` beads, in stringing order, are exactly `p[1], ..., p[n]`. The pattern may start with a bead from either box.

For an expected value `X/Y` in lowest terms print `X · Y^(-1) mod 998244353`, where `Y^(-1)` is the inverse of `Y` modulo `998244353`. In all tests it exists.

Write `expectedBeads(pattern, boxA, boxB)` (in Python and C: `expected_beads`) that returns this number.
