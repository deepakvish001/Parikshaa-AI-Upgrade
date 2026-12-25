A law student reads old case files in a court record room. There are `n` files, listed in the register in order of date. File `i` belongs to a matter with claim value `v_i`, is kept on rack number `r_i`, and reading it is worth `w_i` marks for her project.

She picks a **reading trail**: one or more files, read in register order (she may skip any files), such that **the claim value never goes down** from one chosen file to the next.

The racks stand in one long line. Walking from rack `a` to rack `b` costs `c × |a − b|` marks, because of the time it wastes. She may start at any rack for free.

**Find the largest total of a trail**: the marks of the chosen files minus all the walking between neighbouring files of the trail.

Write the function `bestTrail(v, r, w, c)` (in Python and C: `best_trail`) that returns this number.
