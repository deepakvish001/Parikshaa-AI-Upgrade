A machine in a design lab strings beads one by one. There are `m` colours, numbered `1` to `m`, and two boxes, `A` and `B`. The boxes are so large that their mix of colours never changes.

The machine uses the boxes in turns: bead number 1 comes from box `A`, bead 2 from box `B`, bead 3 from box `A`, and so on. A bead from box `A` has colour `c` with probability `a[c] / (a[1] + ... + a[m])`. A bead from box `B` has colour `c` with probability `b[c] / (b[1] + ... + b[m])`. All beads are drawn independently.

The machine stops as soon as the last `n` beads, in the order in which they were strung, are exactly the wanted pattern `p[1], ..., p[n]`. The pattern may begin with a bead from either box.

**Find the expected number of beads on the string when the machine stops, modulo `998244353`.** The expected value is a fraction `X/Y` in lowest terms; print `X · Y^(-1) mod 998244353`, where `Y^(-1)` is the inverse of `Y` modulo `998244353`. In all tests the inverse exists.

Write the function `expectedBeads(pattern, boxA, boxB)` (in Python and C: `expected_beads`) that returns this number.
