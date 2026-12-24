## Problem

**Find the largest profit from buying and selling one unit at a time with a loss charge on each sale.**

```text
Input         Output
6 1           10
2 6 9 3 4 8
```

The units bought at 2 and 3 are sold at 9 and 8. After the charge of 1 each, this gives 6 + 4 = 10.

## Understand The Problem

- One action in one hour at most.
- The charge is paid only on a sale.
- Unsold units give nothing, so it is fine to never buy them.

> **Note:** A sale needs a unit bought in an earlier hour.

## Coming Up With The Solution

### Example 1: a sale that gets moved

Take `f = 1` and prices 1, 5, 12. At 5 you sell the unit of cost 1 and gain 3, and push the token 4. At 12 the token is the cheapest: gain 12 - 1 - 4 = 7. The total 10 equals buying at 1 and selling at 12.

**Why this example?** It shows that selling early was not a final choice.

### Brute force

Keep the best money for every number of stored units. Each hour updates all of them, about a billion steps for 50000 hours, too slow.

### Optimal

Keep a min-heap of costs. At price `p`, if the smallest is below `p - f`, take it and add the difference. Push `p - f` back: taking it later at a higher price means the sale moves from this hour to that one, and this hour is free again. Then push `p`, so this hour can be a purchase. The token is smaller than `p` or equal, so it is used first, and the hour is never used twice.

## Writing The Solution

Read the input, call `bestProfit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:grid-battery-buy-sell-with-los-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: pushing `p` as the token, which charges the loss two times.

**When a greedy choice may be wrong later, push a token that can undo it.**
