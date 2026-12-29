Change as few numbers as possible so that the first and last, the second and second last, and so on all have the same sum. There are `n` baskets in a row, where `n` is even, and basket `i` holds `a[i]` mangoes. That makes `n / 2` facing pairs.

In one change, pick one basket and make its number of mangoes any value from `1` to `m`.

**Find the fewest changes after which every facing pair has the same total.** You may choose that total freely.

Write the function `fewestChanges(a, m)` (in Python and C: `fewest_changes`) that returns the number of changes.
