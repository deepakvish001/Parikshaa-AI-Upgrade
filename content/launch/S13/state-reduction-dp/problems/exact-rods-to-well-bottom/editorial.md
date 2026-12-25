## Problem

**Choose exactly `K` rods with total length `T` at the smallest price.**

```text
Input    Output
3 9 47   64
3 4
5 9
8 11
```

Nine rods of 47 metres are 20 metres more than nine rods of 3. Four rods of 8 bring exactly 4 · 5 = 20, and this costs 64.

## Understand The Problem

- Both the number of rods and the length are exact.
- Only the length above the shortest rod matters; call the largest such value `D`.
- `K` can be a billion, `D` at most 499.

> **Note:** Prices follow no rule, so a longer rod may be cheaper.

## Coming Up With The Solution

### Example 1: halves of six rods

Take six rods with 0, 0, 1, 4, 5, 5 metres above the shortest. Pairs of neighbours are 0-0, 1-4 and 5-5, with the differences 0, 3 and 0. Give the larger one of each pair to the half that is behind. The halves are 0 + 4 + 5 = 9 and 0 + 1 + 5 = 6.

**Why this example?** The differences of the pairs add up to at most `D`, here 5, so the halves are never farther apart.

### Brute force

Adding rods one by one over all lengths needs far more than 10^18 steps.

### Optimal

Let the line give `k · T / K` metres to `k` rods. Suppose a total for `2k` rods is within `D` of its line. Split its rods as above. Each half is within `D/2` of half the total, and so within `D/2 + D/2 = D` of the line for `k`. For an odd number take away one rod: a rod at least as long as the average if the total is above the line, else one at most as long. The rest stays within `D`. So about `2D` totals are enough for each number of rods. Read `K` in binary. Each digit doubles the rods by joining two halves, and a digit 1 adds one rod. Both take about `D²` steps.

## Writing The Solution

Read the input, call `cheapestString`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exact-rods-to-well-bottom-run]]

The time complexity is O(D² · log K), D is the longest length minus the shortest and the extra space is O(D).

Common mistake: joining only equal halves.

**A big exact choice is two nearly equal smaller ones.**
