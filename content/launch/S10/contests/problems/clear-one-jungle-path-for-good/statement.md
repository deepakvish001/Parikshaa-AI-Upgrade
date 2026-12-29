In a tree, set exactly one path's thickness to `0` so that the total need over all camp pairs is as small as possible.

- `n` camps are joined by `n - 1` two-way paths, so there is exactly one route between any two camps. Path `i` joins `u_i` and `v_i` and has **thickness** `w_i`.
- The **need** of a pair `{x, y}` is the largest thickness on the route from `x` to `y`.

**Choose the path so that the sum of the needs over all unordered pairs of different camps is as small as possible.** Report that sum and the number of the path. If several paths give the same sum, report the smallest path number.

Write the function `bestClearing(n, paths)` (in Python: `best_clearing`; C writes the path number through a pointer) that returns the sum and the path number.
