## Problem

**Count the batting orders in which everyone gets a position he accepts.**

```text
Input   Output
3       3
110
011
111
```

Player 1 accepts positions 1 and 2, player 2 accepts 2 and 3, and player 3 accepts all. Three orders fit these lists.

## Understand The Problem

- Row `i` of the input is the list of positions of player `i`.
- An order gives each player one position, with no two sharing.
- The count can be large, so it is taken modulo `1000000007`.

> **Note:** The next position to fill is always the number of players already placed.

## Coming Up With The Solution

### Example 1: two players who share one wish

Take 3 players with rows 100, 111 and 111. Position 1 can go to any of them. After player 1 takes it, the other two can fill positions 2 and 3 in 2 ways. If player 2 or 3 took position 1, player 1 has no place left. So the answer is 2.

**Why this example?** It shows that an early choice can leave a later player with nothing, and the count of that branch is 0.

### Brute force

List every order and test it. For 18 players there are about 6 · 10^15 orders.

### Optimal

Let `dp[mask]` be the number of ways in which exactly the players of `mask` fill the first positions. The next position is `popcount(mask)`. For every free player who accepts it, add `dp[mask]` to `dp[mask | 1 << p]`. Start with `dp[0] = 1`; the answer is the entry with all bits on.

## Writing The Solution

Read the input, call `countOrders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:batting-order-allowed-position-run]]

The time complexity is O(2^n · n) and the extra space is O(2^n).

Common mistake: multiplying the number of willing players per position. Who is still free depends on the earlier picks.

**When only the set of used items matters, count over sets, not over orders.**
