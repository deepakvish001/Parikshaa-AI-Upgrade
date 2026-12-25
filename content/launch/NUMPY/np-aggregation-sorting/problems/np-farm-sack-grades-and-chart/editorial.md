## Problem

**How many sacks and kilograms are in each grade, and how tall is each bar?**

```text
Input      Output
1          1 1 1
3 2 10 3   5 15 30
5 15 30    1 1 1
10 20
```

The limits are `10` and `20`, so `5`, `15` and `30` get grades `0`, `1` and `2`. The chart has edges `0 10 20 30`; `30` sits on the last edge and is counted in the last bar.

## Understand The Problem

- A weight equal to a limit counts that limit.
- Every grade is printed, also an empty one.

> **Note:** the chart and the grades are independent: they use different edges and treat an end value differently.

## Coming Up With The Solution

### Example 1: two equal sacks on a limit

Take limits `4 9` and weights `4 4 2`. Inserting to the right of equal values gives grades `1 1 0`. Counting gives `1 2 0`, and adding the weights per grade gives `2 8 0`. With `w = 2` and `b = 2` the edges are `0 2 4`: the weight `2` and both weights `4` fall in the second bar, so the heights are `0 3`.

**Why this example?** it shows a tie with a limit, a repeated grade and an empty grade together.

### Brute force

For every sack, count the limits not above it, add to that grade, and test each bar. It is simple and costs `n * (m + b)` Python steps.

### Optimal

`np.searchsorted(limits, weights, side="right")` returns, for each weight, how many limits are less than or equal to it. `np.bincount` counts each grade, and with `weights=` adds the kilograms; `minlength=m + 1` keeps the empty grades. The weighted result is a float array, so turn it back into integers. `np.histogram` with edges `np.arange(b + 1) * w` follows the chart rule exactly, including the closed last bar.

## Writing The Solution

Read the input, call `sack_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log m + n log b + m + b) and the extra space is O(n + m + b).

Common mistake: writing `totals[grade] += weights`, which adds only one sack for each repeated grade.

**Find the range with `searchsorted`, then let `bincount` do the adding.**
