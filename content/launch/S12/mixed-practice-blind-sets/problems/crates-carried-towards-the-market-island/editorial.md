## Problem

**For every market island, count the first moves that leave a lost position for the other player.**

```text
Input     Output
4         1 2 2 1
1 1 2
2 6 4 4
```

With market 1 the islands 2 and 3 are one bridge away and hold 6 and 4 crates, XOR 2. Only carrying 2 crates of island 2 makes it zero, so the first number is 1.

## Understand The Problem

- A move carries crates one bridge closer to the market.
- The market's own crates never matter.
- A move is an island together with a number of crates.

> **Note:** The number of crates can be large, but from one island at most one number works.

## Coming Up With The Solution

### Example 1: a line of three islands

Market at island 1, crates 0 at island 1, 3 at island 2 and 5 at island 3. Island 2 is at odd distance. The XOR is 3. Meena can carry all 3 crates to the market. She can also carry from island 3 to island 2, but the odd pile would grow, not reach 0.

**Why this example?** It shows both kinds of moves and why only the odd piles count.

### Brute force

Search the whole game tree for every market. It only works for a few crates.

### Optimal

Suppose the XOR of the piles at odd distance is zero. If the opponent carries crates from an even island, you carry the same crates one step further, and the XOR stays zero. If they carry from an odd island, the XOR becomes non-zero, and as in Nim you can fix it. So a winning move makes that XOR zero. From an odd island v this is possible once, when `a_v ^ X < a_v`. From an even island v with next island p, the pile at p must grow from `a_p` to `a_p ^ X`, so `0 < (a_p ^ X) - a_p ≤ a_v`. Colour the islands by parity, so X takes only two values. Count for market 1. Moving the market over one bridge turns only that bridge, so each count changes by at most one.

## Writing The Solution

Read the input, call `winningMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crates-carried-towards-the-mar-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting a move of zero crates when X is zero.

**Find the losing positions first, then count the moves that reach them.**
