A company has `n` laboratories. Laboratory `1` is the head. Every other laboratory `i` reports to one laboratory `boss_i`. Laboratory `x` is **below** `v` if you reach `v` by going from `x` to its boss, then to the boss of that one, and so on.

Laboratory `v` makes `make_v` beads and can use at most `need_v` beads for necklaces. Beads can only be sent down: `v` can send at most `lane_v` beads **to each** laboratory below it, not only to those that report to it directly. So `v` has one lane to every laboratory below it, and each of these lanes takes up to `lane_v` beads.

A laboratory can use its own beads, use beads that it received, and also send received beads further down. Beads that nobody uses are left over.

**Find the largest total number of beads that can be used in all laboratories together.**

Write the function `mostBeads(n, boss, make, need, lane)` (in Python and C: `most_beads`) that returns this number.
