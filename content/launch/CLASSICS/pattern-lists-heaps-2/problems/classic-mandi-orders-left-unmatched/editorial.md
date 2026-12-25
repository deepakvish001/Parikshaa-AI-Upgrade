## Problem

**Run all orders through the desk and add up the kilos that never traded.**

```text
Input     Output
4         8
B 40 10
S 45 6
S 35 4
B 50 8
```

The first two orders cannot trade, because 45 is more than 40. The third sells 4 kilos at once. The fourth buys 6 kilos and waits for 2 more. Buyers are left with 6 and 2.

## Understand The Problem

- A price fits when the seller asks no more than the buyer pays.
- A new order may trade with several waiting orders, one after another.
- The answer counts waiting kilos on both sides.

> **Note:** The total can reach 4·10^13, so it needs a 64-bit number.

## Coming Up With The Solution

### Example 1: the price matters, not the arrival time

Take buys at 50 and then 100, each of 4 kilos. A sell at 10 takes the buyer at 100. A later sell at 70 finds only the buyer at 50, so it cannot trade, and 8 kilos wait.

**Why this example?** Matching the older buyer first would let the second sell trade too, and the answer would change.

### Brute force

Keep a list of waiting orders and search all of it for the best price every time. It costs about n squared steps, far too slow when nothing matches for a long while.

### Optimal

Only the best price on the other side matters. Keep waiting sells in a min-heap and waiting buys in a max-heap. While the new order has kilos and the top of the other heap fits, trade the smaller amount and remove an emptied order. Push what remains into its own heap. Every order is pushed and removed at most once, so the work is O(n log n).

## Writing The Solution

Read the input, call `unmatchedKilos`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mandi-orders-left-unma-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: stopping after one match, or adding the kilos in a 32-bit integer.

**When the best waiting item is needed again and again, and items keep arriving, use a heap.**
