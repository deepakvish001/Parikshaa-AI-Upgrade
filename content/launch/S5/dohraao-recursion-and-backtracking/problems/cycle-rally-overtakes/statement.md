Count the overtakes in a race where riders start `g` seconds apart at constant pace.

Riders start in list order: rider 1 at second 0, rider 2 at second `g`, rider 3 at second `2g`, and so on. So rider `k` starts at second `(k − 1) · g` and takes `p_k` seconds per km, over `D` km. So they finish at `(k − 1) · g + D · p_k`.

An **overtake** is a later starter passing an earlier starter. Riders finishing at the **same second** have not overtaken each other.

**Print the total number of overtakes.**

For example, `D = 10`, `g = 60`, paces `200 180 195 170`: finishes are 2000, 1860, 2070, 1880. Rider 2 passes rider 1, and rider 4 passes riders 1 and 3: 3 overtakes. So rider 3, with 2070 seconds, is passed. Rider 4 is faster than rider 2 but starts 120 seconds later and gains only 100.

With up to `10^5` riders the answer can be about `5 · 10^9`: use a 64-bit number (`long long` in C++ and C, `long` in Java). Checking every pair is too slow. Write recursive `sortCount(f, lo, hi)` (in Python and C: `sort_count`) that takes finish times `f` of riders `lo` to `hi − 1` (from 0), returns the overtakes among them, and leaves those times sorted.
