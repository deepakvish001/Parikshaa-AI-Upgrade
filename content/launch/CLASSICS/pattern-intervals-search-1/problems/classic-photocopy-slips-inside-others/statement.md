Before the exams, students drop slips at the library's photocopy desk. Each slip asks for the pages from `left` to `right` of the same question bank, both pages included. There are `n` slips.

A slip is **useless** if all its pages are on another slip, that is, another slip has `c ≤ left` and `right ≤ d`. If several slips ask for exactly the same pages, keep one of them.

**Throw away every useless slip and list the slips that stay**, in increasing order of their first page. Write the function `keptSlips(left, right)` (in Python and C: `kept_slips`) that returns them.
