You get `t` arrays of student heights `a[0], a[1], ..., a[n - 1]`. Check with recursion whether each is in order, shortest first. Equal neighbours are fine; it is wrong only where a value is **larger** than the one on its right. For each array:

- If `a[i] ≤ a[i + 1]` for every `i` from `0` to `n - 2` (the array is **non-decreasing**), print `SORTED`.
- Otherwise, **print the first index `i` with `a[i] > a[i + 1]`**: the first place where the teacher stops.

An array with one value is `SORTED`.

Write one recursive function and no loop for the check:

- `firstDrop(a, i)` returns the first index `j ≥ i` with `a[j] > a[j + 1]`, or `-1` if there is none.
- Pass the array by reference and move only the index `i`. The check for each array starts with `firstDrop(a, 0)`.
- Be careful at the right end: the last pair is `(n - 2, n - 1)`. There is no `a[n]`.

Each array has at most 5000 values, so the recursion is at most 5000 calls deep.
