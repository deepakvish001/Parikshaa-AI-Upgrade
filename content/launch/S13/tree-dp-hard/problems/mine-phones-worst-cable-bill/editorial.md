## Problem

**Choose exactly 2m chambers so that their worth minus the longest possible pairing is as large as it can be.**

```text
Input       Output
5 1         13
4 9 7 8 1
1 3
1 2
2 4
3 1
```

Chambers 2 and 4 are worth 17 and lie 4 metres apart, so the profit is 13. No other two chambers do better.

## Understand The Problem

- The contractor picks the pairs, so the bill is the **largest** total, not the smallest.
- Exactly 2m phones are placed, even at a loss.

> **Note:** You never need to know the pairs, only the total.

## Coming Up With The Solution

### Example 1: three below, one above

Let m = 2, with 3 phones below a tunnel of 7 metres and 1 above. Only one phone is above, so at most 1 cable crosses, and the tunnel costs 7. With 2 below and 2 above, 2 cables cross and it costs 14.

**Why this example?** It shows that more phones below can mean a smaller bill.

### Brute force

Try every set and every pairing. Even 30 chambers with 10 phones give 30 million sets, so this is hopeless for 30000.

### Optimal

With x phones below a tunnel, at most min(x, 2m - x) cables cross it. The contractor reaches this in all tunnels at once: some chamber has at most m phones in each part around it, and he can pair phones of different parts, so every cable passes through that chamber. So keep `dp[v][x]`, the best value with x phones below v. Subtract `w · min(x, 2m - x)` when you go up, then join the child's table to the parent's. Loop only over counts that both parts can have. Then the joins cost O(n · m) together, not O(n · m^2).

## Writing The Solution

Read the input, call `bestProfit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mine-phones-worst-cable-bill-run]]

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: giving every chamber a full table of 2m + 1 counts. The answer is right, but the time is m times larger.

**Turn a pairing into a count on each edge, and bound the counts by the size of each part.**
