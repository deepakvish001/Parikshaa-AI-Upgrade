Power goes from box `1` (the generator) to box `n` (the set) through `m` cables; cable `i` carries power only from box `u` to box `v`, at most `c` units. **Find every cable such that raising only its limit by 1 makes the largest total power at the set bigger.** Print how many there are, then their numbers in increasing order.

- Power can be split and joined at the boxes in the best way, so the set gets the largest total possible.
- Several cables may join the same two boxes.
- A cable's limit can grow by `1` unit, and only one cable is changed at a time.

Write the function `usefulCables(n, cables)` (in Python and C: `useful_cables`) that returns these numbers. Cables are numbered `1` to `m` in input order.
