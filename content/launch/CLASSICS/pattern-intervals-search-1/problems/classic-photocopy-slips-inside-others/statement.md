Throw away every page range that lies inside another one, and list the rest. There are `n` slips, and each asks for the pages from `left` to `right`, both included.

A slip is **useless** if all its pages are on another slip, that is, another slip has `c ≤ left` and `right ≤ d`. If several slips ask for exactly the same pages, keep one of them.

**List the slips that stay**, in increasing order of their first page. Write the function `keptSlips(left, right)` (in Python and C: `kept_slips`) that returns them.
