## Problem

**Print the k-th chain from player 1 to player n in dictionary order, or -1.**

```text
Input   Output
5 6 3   1 3 5
3 5
1 3
1 2
2 3
2 5
3 4
```

The chains are 1-2-3-5, 1-2-5 and 1-3-5. Player 2 owns the first two, so the third one starts 1-3 and goes to 5.

## Understand The Problem

- A pair is one-way and always goes to a bigger number.
- A chain must end at player `n`; other dead ends do not count.
- `k` can be as large as 10^18.

> **Note:** The order is decided by the first step that differs, so all chains through a smaller next player come first.

## Coming Up With The Solution

### Example 1: two blocks

Take pairs 1-2, 1-3, 2-4, 3-4 and 2-3, with k = 2. From 1, player 2 owns two chains: 1-2-3-4 and 1-2-4. So the second chain goes through 2. At player 2, player 3 owns one chain, so skip it, k becomes 1, and player 4 is taken: 1-2-4.

**Why this example?** It shows both a step that is taken and a block that is skipped.

### Brute force

Produce chains in order and stop at the k-th. With 100 players and skip pairs there are more chains than any computer can list.

### Optimal

Count `ways[u]`, the chains from `u` to `n`, from the largest number down. Cap each count at `k`, since a bigger value makes no difference and could overflow. If `ways[1]` is below `k`, print -1. Otherwise start at player 1. Sort the next players. For each one, if `k` fits inside its count, move there; if not, subtract its count and try the next.

## Writing The Solution

Read the input, call `kthChain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cricket-kth-batting-chain-run]]

The time complexity is O(n + m log m) and the extra space is O(n + m).

Common mistake: taking the counts modulo 1000000007. A count is compared with `k`, so it must be the true value or the cap.

**Counting what lies behind each first step lets you jump over whole blocks.**
