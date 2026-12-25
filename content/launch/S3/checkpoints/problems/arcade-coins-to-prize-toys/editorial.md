## Problem

**Find the number of prize toys and the leftover tickets after the child spends the coins on games.**

```text
Input       Output
3           3 3
20 6 5 4    0 0
7 10 3 2    1 0
12 4 7 21
```

With 20 coins and 6 a game there are 3 games and 15 tickets. A toy costs 4, so 3 toys use 12 tickets and 3 remain. The other cases work the same way.

## Understand The Problem

- Only whole games can be played, so spare coins are lost to the game.
- All tickets are pooled before the trade.
- `t` cases do not affect each other.

> **Note:** Both steps are whole divisions. The order matters: first games, then tickets, then toys.

## Coming Up With The Solution

### Example 1: a small visit with spare coins

Take 25 coins, 4 a game, 6 tickets a game and toys of 10. There are 6 games and 36 tickets. That gives 3 toys and 6 tickets left.

**Why this example?** It has spare coins and spare tickets, so both divisions do real work.

### Brute force

You could play game after game and trade toy after toy in loops. With 10^9 games this is far too slow, but it shows what to compute.

### Optimal

Compute `games = m // c`. Then `tickets = games * w`. The toys are `tickets // p` and the leftover is `tickets % p`. Each case takes a few operations.

## Writing The Solution

Read the input, call `countPrizes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:arcade-coins-to-prize-toys-run]]

The time complexity is O(1) per case and the extra space is O(1).

Common mistake: storing `tickets` in a 32-bit `int`. The product can be near 10^18.

**Check the largest possible value of every product before you choose its type.**
