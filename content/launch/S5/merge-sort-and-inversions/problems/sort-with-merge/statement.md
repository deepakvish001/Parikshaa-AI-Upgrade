In the computer lab, Sana is learning merge sort. Her teacher, Iqbal sir, wants proof that she wrote the merge herself, so he asks her to sort `n` numbers with exactly this merge sort and to count its **jumps**.

To sort the part `a[lo..hi]` (both ends included):

- if it has one number (`lo >= hi`), it is already sorted;
- otherwise let `mid = (lo + hi) / 2`, rounded down. Sort `a[lo..mid]` (the left half, which gets the extra number when the length is odd), then sort `a[mid+1..hi]` (the right half), then **merge** them.

The merge uses two pointers, `i` at the start of the left half and `j` at the start of the right half, and a buffer `tmp`. While both halves still have numbers:

- if `a[i] <= a[j]`, the left number `a[i]` goes next (so a **tie goes to the left**);
- otherwise the right number `a[j]` goes next. This is a **jump**: a right number goes ahead while at least one left number is still waiting.

When one half is empty, the rest of the other half is copied without any comparison (no jumps there). Then `tmp[lo..hi]` is copied back into `a[lo..hi]`.

**Print the sorted numbers, and the total number of jumps over the whole sort.**

A jump counts 1, however many left numbers it passes. In `30 40 10 20`, the last merge takes 10 ahead of both 30 and 40: that is 1 jump, not 2. The answer is 2 jumps (10 and 20), not the 4 pairs that are out of order.

Write a recursive function `sortCount(a, tmp, lo, hi)` (in Python and C: `sort_count`) that sorts `a[lo..hi]` and returns the number of jumps inside it. Make the buffer `tmp` once, of size `n`, and share it with every call.
