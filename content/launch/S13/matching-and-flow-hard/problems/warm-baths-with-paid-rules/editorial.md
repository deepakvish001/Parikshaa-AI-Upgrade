## Problem

**Choose new temperatures so that the changes and the broken rules together cost as little as possible.**

```text
Input      Output
3 3        34
20 5 4
10 3 6
14 2 9
1 2 4 7
1 3 1 3
2 3 -9 6
```

With no change the rules cost 42 + 15 + 30 = 87. Moving bath 1 down by 6 and bath 3 up by 5 costs 24 + 10 = 34 and repairs everything.

## Understand The Problem

- Every rule is about the difference of two baths.
- A broken rule costs `p` for each degree above `c`, not one fixed payment.
- The new temperatures may leave the range of the old ones.

> **Note:** The best cost is never above the payments for no change at all.

## Coming Up With The Solution

### Example 1: two baths and one rule

Bath 1 has 5 degrees, bath 2 has 9, and the rule asks for `x_1 - x_2 ≤ -5` with `p = 8`. It is broken by 1 degree. Making bath 1 cooler costs 2, making bath 2 warmer costs 4. The best cost is 2. In the flow, a unit gains 1, and the edge of bath 1 lets 2 units through.

**Why this example?** The capacities are prices and the edge values are degrees. The dual swaps the two roles.

### Brute force

Try all temperatures of all baths. With 60 baths and a million degrees this is hopeless.

### Optimal

Let `y_i = x_i - a_i` and let `y_0 = 0`. All parts of the cost have the form `w · max(0, y_i - y_j - k)`. This is the largest `f · (y_i - y_j - k)` with `0 ≤ f ≤ w`. The smallest sum over all `y` is finite only if `f` is balanced at every node. So the answer is the circulation with the largest value, where edge `i` to `j` has capacity `w` and value `-k`. Fill all edges of positive value, then repair the balance with shortest paths, using potentials.

## Writing The Solution

Read the input, call `cheapestSetting`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:warm-baths-with-paid-rules-run]]

The time complexity is O(paths · (n + m) log n) and the extra space is O(n + m).

Common mistake: moving one bath at a time. Two baths with a strong rule between them must move together.

**Costs on differences of numbers turn into flows, and prices turn into capacities.**
