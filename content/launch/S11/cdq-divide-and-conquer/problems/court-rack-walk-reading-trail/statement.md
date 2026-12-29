There are `n` case files, listed in order of date. File `i` has claim value `v_i`, is kept on rack number `r_i`, and is worth `w_i` marks.

A **reading trail** is one or more files, read in list order (any files may be skipped), such that **the claim value never goes down** from one chosen file to the next.

The racks stand in one long line. Walking from rack `a` to rack `b` costs `c × |a − b|` marks. The trail may start at any rack for free.

**Find the largest total of a trail**: the marks of the chosen files minus all the walking between neighbouring files of the trail.

Write the function `bestTrail(v, r, w, c)` (in Python and C: `best_trail`) that returns this number.
