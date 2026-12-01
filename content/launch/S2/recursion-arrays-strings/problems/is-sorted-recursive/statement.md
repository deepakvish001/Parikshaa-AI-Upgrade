On sports day, the PT teacher, Mrs. Kaur, lines the students up by height, shortest first. Before the photo she walks along the line from the left and checks each pair of neighbours. Two students of the same height may stand side by side in either order; that is still fine. The line is wrong only where a student is **taller** than the one on their right.

You get `t` lines of students, as arrays of heights `a[0], a[1], ..., a[n - 1]`. For each array:

- If `a[i] ≤ a[i + 1]` for every `i` from `0` to `n - 2` (the array is **non-decreasing**), print `SORTED`.
- Otherwise, **print the first index `i` with `a[i] > a[i + 1]`**: the first place where the teacher stops.

An array with one value is `SORTED`.

Write one recursive function and no loop for the check:

- `firstDrop(a, i)` returns the first index `j ≥ i` with `a[j] > a[j + 1]`, or `-1` if there is none.
- Pass the array by reference and move only the index `i`. The check for each array starts with `firstDrop(a, 0)`.
- Be careful at the right end: the last pair is `(n - 2, n - 1)`. There is no `a[n]`.

Each array has at most 5000 values, so the recursion is at most 5000 calls deep.
