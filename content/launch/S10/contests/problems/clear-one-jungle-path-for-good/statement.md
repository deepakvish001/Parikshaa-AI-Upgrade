A jungle has `n` camps joined by `n - 1` two-way paths, so there is exactly one route between any two camps. Path `i` joins `u_i` and `v_i` and has **thickness** `w_i`.

To travel between camps `x` and `y`, a ranger carries one cutting tool. Its size must be the largest thickness on the route from `x` to `y`. This number is the **need** of the pair `{x, y}`.

The rangers will clear **exactly one** path completely: its thickness becomes `0`. **Choose the path so that the sum of the needs over all unordered pairs of different camps is as small as possible.** Report that sum and the number of the path. If several paths give the same sum, report the smallest path number.

Write the function `bestClearing(n, paths)` (in Python: `best_clearing`; C writes the path number through a pointer) that returns the sum and the path number.
