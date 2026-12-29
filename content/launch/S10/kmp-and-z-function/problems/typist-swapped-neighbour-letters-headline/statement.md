Count the windows of the text `t` that match the headline `p` with at most one swap of neighbouring letters.

`p` has length `m` and `t` has length `n`. A window of `m` neighbouring letters of `t` **carries the headline** if it is equal to `p`, or becomes equal to `p` after swapping one pair of neighbouring letters inside the window, once.

**Return the number of such windows and the start of the first one**, counting positions from 1.

Write the function `findHeadline(p, t)` (in Python and C: `find_headline`).
