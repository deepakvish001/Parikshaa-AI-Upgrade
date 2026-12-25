## Problem

**Find the number of trades and the number of cards left after all possible trades.**

```text
Input       Output
5           6 5
7 1 4 0 0
2 3 2 3
```

The trades are 3, 1, 2 and 0 on the four lower levels, so 6. The cards left are 1, 1, 1, 2 and 0, so 5.

## Understand The Problem

- `have[i]` is the number of cards you start with at that level.
- A trade always moves value one level up, never down.
- The answer does not depend on the order of trades.

> **Note:** The total can pass two billion, so use a 64-bit type.

## Coming Up With The Solution

### Example 1: three levels, rate 3

Take cards 8, 1, 0 with rates 3 and 3. Level 1 gives 2 trades and keeps 2. Level 2 now has 3, gives 1 trade and keeps 0. Level 3 gets 1. So there are 3 trades, and 3 cards remain. We started with 9 cards and each trade removed 2.

**Why this example?** One trade on level 2 happens only because of cards that came from below.

### Brute force

Do one trade at a time until none is possible. The number of trades can be in the billions, so this is too slow.

### Optimal

The total number of cards falls with every trade, so the process ends. Lower levels never wait for higher ones. So settle level 1, then level 2, and so on. At each level, add the cards coming up, divide by the rate, keep the remainder and pass the quotient up. The top level just collects.

## Writing The Solution

Read the input, call `tradeStars`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-tuck-shop-star-exchange-run]]

The time complexity is O(m) and the extra space is O(1) besides the input.

Common mistake: forgetting the cards that reach the top level, or trading them there.

**A quantity that only goes down proves that a process stops.**
