An elephant herd came back to the lake on some unknown day `D`, counted from the day the reserve opened (`D` can be any integer from 0 upwards, as large as needed). A ranger's diary has `n` pages. Page `i` claims: "dividing `D` by `m_i` leaves the remainder `r_i`".

Some pages may be wrong. A **run** is a group of neighbouring pages `l, l + 1, ..., r`. A run is **believable** if there is at least one day `D` that satisfies every page in it.

**Count the believable runs.**

Write the function `countRuns(n, pages)` (in Python and C: `count_runs`) that returns this number. It may not fit in 32 bits.
