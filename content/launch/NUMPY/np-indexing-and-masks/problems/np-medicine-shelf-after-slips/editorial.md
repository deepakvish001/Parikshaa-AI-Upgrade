## Problem

**How do you add many slips to their medicines, then report and fix the totals that do not fit?**

```text
Input      Output
1          0 20 35
3 2 50     1 0
10 20 30   0
0 2
-15 5
```

Slips give 10 - 15 = -5 for medicine 0, which is listed as short and stored as 0; 30 + 5 = 35 fits.

## Understand The Problem

- The same medicine can appear in many slips.
- Limits are applied once, to the final total.
- A total of exactly `0` or `cap` is inside the shelf.

> **Note:** the two lists describe the totals before fixing.

## Coming Up With The Solution

### Example 1: one busy medicine

Start with 4 strips and `cap = 10`. Slips: -7, then +12. The total is 4 - 7 + 12 = 9, so nothing is fixed. Cutting after the first slip would give 0, then 12, cut to 10, which is wrong.

**Why this example?** it shows that the order of adding and clipping matters.

### Brute force

Add each slip to a Python list in a loop, then clip each value with `min` and `max`. It is correct but loops in Python.

### Optimal

Copy `stock` first. `total[med] += qty` reads `total[med]`, adds, and writes back, so a position that repeats keeps only one of the additions. `np.add.at(total, med, qty)` applies every addition in turn. Then `np.flatnonzero(total < 0)` and `np.flatnonzero(total > cap)` give the two lists in increasing order, and `np.clip(total, 0, cap)` gives the night stock. The lists must come before clipping, because afterwards a full shelf and an overfull one look the same.

## Writing The Solution

Read the input, call `close_shelf`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + k) and the extra space is O(n).

Common mistake: trusting `+=` with repeated indexes; it passes every test where no medicine repeats.

**Repeated positions need `np.add.at`.**
