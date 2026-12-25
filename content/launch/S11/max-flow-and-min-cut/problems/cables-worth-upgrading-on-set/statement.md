A film unit powers its set through a network of junction boxes. Box `1` is at the generator and box `n` is on the set. Cable `i` carries power only from box `u` to box `v`, at most `c` units. The electrician splits and joins power at the boxes as well as it can be done, so the set gets the largest total possible. Several cables may join the same two boxes.

There is money for one better cable: a cable's limit can grow by `1` unit.

**Find every cable such that raising only its limit by 1 makes the largest total power at the set bigger.** Print how many there are, then their numbers in increasing order.

Write the function `usefulCables(n, cables)` (in Python and C: `useful_cables`) that returns these numbers. Cables are numbered `1` to `m` in input order.
