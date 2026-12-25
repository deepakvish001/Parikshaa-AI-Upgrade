## Problem

**Find the largest expected profit when the temperature moves fairly, waiting costs gas, and she may sell at most degrees.**

```text
Input        Output
4 3          9 2
0 1 3 -1 8   1 1
1 1 1        3 1
3 1 2
```

At degree 3 nobody buys, so one minute of gas is paid. It leads to 8 or to a sale for 3 at degree 2, and 11/2 - 1 = 9/2.

## Understand The Problem

- A plan may depend on the temperature.
- Degree `i` with `-1` is not a price of 0; there she must wait.
- The gas of a minute depends on the degree where it starts.

> **Note:** Only the current temperature matters. So a best plan is a set of selling degrees, and from a start only the next ones to the left and right count.

## Coming Up With The Solution

### Example 1: one closed degree between two prices

Take n = 3, prices 0, 5, -1, 9 and gas 1, 2. h is 0, 0, 2, 8. The shifted prices are 0, 5 and 1. At degree 2 the hull is halfway between 5 and 1, so 3. Add h = 2: the profit is 5. Check: (5 + 9)/2 - 2 = 5.

**Why this example?** The shifted hull and the direct sum give the same number.

### Brute force

Try all pairs of selling degrees around the start. With 50000 degrees that is hundreds of millions of pairs for one start.

### Optimal

Without gas the profit of a pair l, r is the straight line between their prices, so the best profit is the upper concave hull. With gas, pick h so that its average over the neighbours is h[i] + c[i]. Then the money, seen as a[i] - h[i], changes like in a fair game. Build the hull of the shifted open points once with a stack, and add h[s] for each start.

## Writing The Solution

Read the input, call `bestPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flask-sold-at-best-degree-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: giving a closed degree the price 0 or -1. Leave it out of the hull.

**Shift the game until it is fair, then the best stopping value is a concave hull.**
