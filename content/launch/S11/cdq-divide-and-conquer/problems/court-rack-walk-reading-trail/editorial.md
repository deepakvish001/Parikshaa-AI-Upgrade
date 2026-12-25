## Problem

**Choose files in order with claims that never fall, to get the most marks minus walking.**

```text
Input    Output
4 2      25
5 1 10
7 6 10
6 2 8
8 2 9
```

The trail 1, 3, 4 has marks 27 and walks only from rack 1 to rack 2, which costs 2. That gives 25.

## Understand The Problem

- The order of reading is the register order.
- The walking cost is paid between neighbours of the trail only, not for the first file.
- Skipping files is free.

> **Note:** Totals pass 2^31, so use 64-bit integers.

## Coming Up With The Solution

### Example 1: three files, one far away

With `c = 1`, take files (claim, rack, marks) = (1, 10, 5), (2, 80, 5), (3, 12, 5). Going through all three costs 70 + 68 of walking. Going 1 then 3 gives 10 − 2 = 8, which is best.

**Why this example?** The best file to come from is not the previous one, and racks can be on either side.

### Brute force

For every file try all earlier files with a claim not larger. With 36000 files this is about 650 million pairs, too slow.

### Optimal

`best[i] = w_i + max(0, best[j] − c·|r_i − r_j|)`. Split the absolute value: for `r_j ≤ r_i` the term is `(best[j] + c·r_j) − c·r_i`, otherwise `(best[j] − c·r_j) + c·r_i`. Run divide and conquer on the register: finish the left half, then sweep both halves by claim value, adding left files into two Fenwick maximums over racks and asking for right files. Then finish the right half, whose totals now include everything from the left.

## Writing The Solution

Read the input, call `bestTrail`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:court-rack-walk-reading-trail-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: solving the right half before the left half has passed its totals to it. A DP must go left, cross, right.

**In a DP, divide and conquer must go left half, cross, right half, in that order.**
