**Cut the path into stages with non-decreasing stage numbers, and find the largest total the tea stalls earn.** The path has `n` metres with up to 12 crystal kinds, `0` to `11`. `crystal[i]` is the sum of `2^c` over kinds `c` seen at metre `i`: `crystal[i] = 5` means kinds `0` and `2`, `crystal[i] = 0` a bare wall.

Each **stage** is one or more metres in a row, and every metre is in exactly one. The **number of a stage** is the sum of `2^c` over all kinds seen on at least one of its metres. **A stage number is never smaller than the one before it** (equal is fine).

A stage ending at metre `i` earns `sale[i]`; the last ends at `n`. One single stage is always allowed.

Write `bestTour(n, crystal, sale)` (in Python and C: `best_tour`) that returns this total.
