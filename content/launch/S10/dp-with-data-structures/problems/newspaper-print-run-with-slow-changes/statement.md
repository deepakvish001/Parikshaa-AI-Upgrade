A newspaper press plans the next `n` days. On day `i`, the readers want exactly `a[i]` copies. The press chooses how many copies `h[i]` to print, a whole number that is 0 or more.

- Each copy that is **short** on day `i` loses `s[i]` rupees.
- Each copy that is **extra** on day `i` wastes `e[i]` rupees.

The machines cannot change speed quickly. From one day to the next, the print run can **rise by at most `up`** copies and **fall by at most `down`** copies. The first day can be any number. Copies are not carried to another day.

**Find the smallest total loss over all `n` days.**

Write the function `smallestLoss(n, up, down, a, s, e)` (in Python and C: `smallest_loss`) that returns this loss.
