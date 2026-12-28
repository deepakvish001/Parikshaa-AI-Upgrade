## Problem

**Divide the brands into two groups so that the variance of the repair cost falls the most.**

```text
Input                     Output
2                         32088.888889 1 1
6 3                       0.000000 0
0 1 2 0 1 2
500 100 480 520 140 500
3 2
1 1 1
70 90 80
```

Brands 0 and 2 cost about 500 and brand 1 about 120, so brand 1 alone leaves both counters nearly even, and the fall is 32088.888889.

## Understand The Problem

- A brand is never cut in two: all its repairs go to one counter.
- Only the brands in the list count; an unused number is skipped.
- The cheap counter is the one with the smaller mean cost.

> **Note:** The fall equals $\frac{n_A n_B}{n^2}$ times the squared difference of the two mean costs. So a good division has means far apart and enough repairs on both sides.

## Coming Up With The Solution

### Example 1: three brands

Means 10, 20 and 60 with 4, 4 and 2 repairs. Cut after the first: 4 against 6, means 10 and 33.3, fall 0.24 · 544.4 = 130.7. Cut after the second: 8 against 2, means 15 and 60, fall 0.16 · 2025 = 324. The second cut wins.

**Why this example?** It shows that the pull of the far brand can win although it has few repairs.

### Brute force

Trying every set of brands means $2^{k-1}$ divisions. At 20 brands that is over 500,000, and at 20,000 brands it can never end.

### Optimal

If a dear brand sits in the cheap counter while a cheaper one sits with the dear, moving one of them never makes the fall smaller. So the best division is a cut in the order of mean cost. Count and add up per brand with `np.bincount`, sort by mean, take running sums and work out the fall for all cuts in one line. The first cut within `1e-9` of the largest has the fewest brands.

## Writing The Solution

Read the input, call `split_brands`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + k log k) and the extra space is O(n + k).

Common mistake: Cutting by brand number. The number is only a name; brand 7 is not more than brand 2.

**Give each brand its mean, sort, and a set problem becomes a cut on a line.**
