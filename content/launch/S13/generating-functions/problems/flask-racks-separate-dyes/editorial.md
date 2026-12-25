## Problem

**Fill lines and rings so that neighbours differ and no dye appears in two racks.**

```text
Input   Output
2 5     240
1 2
1 3
```

Take 20 ways for the short line, then 3 dyes are left and give 12 ways for the other line.

## Understand The Problem

- `k` can be as large as 10^18.
- A rack may use few or many dyes, so the number of dyes left for the others is not fixed.
- The total number of flasks is at most 100000.

> **Note:** A ring of 3 always needs three dyes.

## Coming Up With The Solution

### Example 1: a ring of 4 alone, k = 3

The splits into groups are: one with 2 groups (opposite flasks together), two with 3 groups, one with 4 groups. With 3 dyes that is 1 · 6 + 2 · 6 + 1 · 0 = 18 ways.

**Why this example?** The ring formula gives 2⁴ + 2 = 18 as well.

### Brute force

Go flask by flask and decide which dye it shares. The number of splits grows faster than any power.

### Optimal

Look at groups of equal dye, not at the dyes. A split of all flasks is one split of each rack, and the group numbers add up. So the series of splits are multiplied, with divide and conquer. At the end t groups get dyes in k(k-1)...(k-t+1) ways. For one rack, W(x) = sum of s_j · x(x-1)...(x-j+1), so W(x) / x! are the coefficients of e^x times the series of s. Multiply by e^(-x) to get s.

## Writing The Solution

Read the input, call `countPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flask-racks-separate-dyes-run]]

The time complexity is O(N log² N), N is the number of flasks and the extra space is O(N).

Common mistake: treating a ring as a line of a minus a line of a - 1 flasks. When the two ends are equal, a ring of a - 1 remains.

**When parts must not share colours, count colour groups first and name the colours last.**
