## Problem

**Change the wished amounts as little as possible so that they fit the limits, given equals taken, and the scale is not overloaded.**

```text
Input         Output
2             4.500000000 2.500000000 2.000000000
3 100         3.000000000 2.000000000 1.000000000
5 1 10 1
2 1 10 -1
1 0.5 10 -1
3 6
5 1 10 1
2 1 10 -1
1 0.5 10 -1
```

One push of 0.5 balances case 1. A taker with weight 0.5 gives way twice as far as one with weight 1.

## Understand The Problem

- A wish outside its limits is allowed; the amount is not.
- Weights count: who minds less changes more.
- The scale counts given and taken grain, so each side gets $B / 2$ at most.

> **Note:** At the best answer no small trade between two families helps. So all families that are not at a limit feel the same push $c_i (v_i - a_i) \cdot y_i = u$.

## Coming Up With The Solution

### Example 1: two givers and a taker, and a small scale

Wishes 4 and 2 to give, 6 to take, all weights 1, limits 10, $B$ is 8. The balance is there already: 6 = 6, but the scale holds 12. So each side must sum to 4. The givers go down by 1 each to 3 and 1, the taker goes down by 2 to 4.

**Why this example?** The two sides need different pushes, 1 and 2, so one push for all cannot do it.

### Brute force

Guess the two forces by halving, one inside the other. That is 10,000 looks at all families, 400 million steps for 40,000.

### Optimal

The sum of $y_i a_i$ for a push $u$ starts at the full limits of the givers and never rises. Each family bends it twice, at $u = c_i y_i v_i$ and at $u = c_i y_i (v_i - C_i)$. Sort the bends, add up slopes and values, and solve on the piece that crosses 0. If the total is above $B$, the limit is met exactly. Then both side sums are fixed at $B / 2$, and the sides are two separate problems for the same function.

## Writing The Solution

Read the input, call `settle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Pushing once by the average difference and cutting to the box afterwards. Each cut family leaves its share undone, so the balance is wrong again.

**Find the push, not the amounts.**
