Choose how many copies to print on each of `n` days so that the total loss is as small as possible.

- On day `i` readers want exactly `a[i]` copies. You print `h[i]` copies, a whole number 0 or more.
- Each copy **short** on day `i` loses `s[i]` rupees. Each **extra** copy wastes `e[i]` rupees.
- From one day to the next the print run can **rise by at most `up`** and **fall by at most `down`**. The first day can be any number.
- Copies are not carried to another day.

**Find the smallest total loss over all `n` days.**

Write the function `smallestLoss(n, up, down, a, s, e)` (in Python and C: `smallest_loss`) that returns this loss.
