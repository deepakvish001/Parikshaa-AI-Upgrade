Kavita types a newspaper page very fast. Her only mistake is that two **neighbouring** letters sometimes come out in the wrong order.

You have the headline `p` of length `m` and the typed page `t` of length `n`. A window of `m` neighbouring letters of `t` **carries the headline** if it is equal to `p`, or if it becomes equal to `p` after swapping one pair of neighbouring letters inside the window, once.

**Count the windows that carry the headline, and find where the first of them starts.**

Write the function `findHeadline(p, t)` (in Python and C: `find_headline`) that returns the count and the first start, counting positions from 1.
