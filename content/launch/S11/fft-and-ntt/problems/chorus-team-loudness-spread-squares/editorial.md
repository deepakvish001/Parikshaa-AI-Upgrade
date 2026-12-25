## Problem

**For every chorus size, add the square of loudest minus softest over all choruses.**

```text
Input       Output
5           0 64 115 73 16
1 1 3 4 5
```

The voices 1 1 3 4 5 are already in order. Pairs give 64 for size 2, and only the full chorus exists for size 5.

## Understand The Problem

- `a[i]` is the loudness of one singer, and equal voices are still different singers.
- The output has one total for each size from 1 to n.
- Size 1 always gives 0.

> **Note:** Sorting changes no chorus, only the order in which we name the singers.

## Coming Up With The Solution

### Example 1: three sorted voices

Take 2, 5, 9. The pairs one place apart give 9 + 16 = 25, and the pair two places apart gives 49. Size 2 totals 74. Size 3 has one chorus, which needs the middle singer between the ends, so it takes only the distance 2 sum, 49.

**Why this example?** It shows that only the distance in the sorted order decides how many choruses a pair serves.

### Brute force

List every subset. Even all pairs alone are about 3.2 billion at `n = 80000`.

### Optimal

After sorting, positions i and j with `d = j − i` are the ends of C(d−1, k−2) choruses of size k. So group pairs by d. The sum of (a[i+d] − a[i])² is two range sums of squares minus twice the sum of a[i]·a[i+d], and the last is the array multiplied by its reverse. Next, C(d−1, k−2) = (d−1)! / ((k−2)! · (d−k+1)!). Multiply each sum by (d−1)!, correlate with the inverse factorials, and divide by (k−2)!. That is the second convolution.

## Writing The Solution

Read the input, call `spreadTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chorus-team-loudness-spread-sq-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting to add the modulus after subtracting the cross term, which leaves negative numbers in the totals.

**When a count depends only on the distance, first sum by distance, then spread the sums with a second convolution.**
