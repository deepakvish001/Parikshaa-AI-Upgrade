Sort `n` numbers with exactly this merge sort, and count its **jumps**. To sort `a[lo..hi]` (both ends included):

- if `lo >= hi`, it is already sorted;
- otherwise let `mid = (lo + hi) / 2`, rounded down. Sort `a[lo..mid]`, then `a[mid+1..hi]`, then **merge** them.

The merge uses pointer `i` on the left half, `j` on the right half, and a buffer `tmp`. While both halves have numbers:

- if `a[i] <= a[j]`, `a[i]` goes next (a **tie goes to the left**);
- otherwise `a[j]` goes next. This is a **jump**.

When one half is empty, copy the rest of the other (no jumps). Then copy `tmp[lo..hi]` back into `a[lo..hi]`.

**Print the sorted numbers, and the total number of jumps.**

A jump counts 1, however many left numbers it passes. In `30 40 10 20` the answer is 2 jumps (10 and 20), not the 4 pairs that are out of order.

Write a recursive function `sortCount(a, tmp, lo, hi)` (in Python and C: `sort_count`) that sorts `a[lo..hi]` and returns the number of jumps inside it. Make `tmp` once, of size `n`, and share it with every call.
