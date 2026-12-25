## Problem

**Count the first moves that make the first player sure to win.**

```text
Input     Output
7 1       1
2
#......
```

The run of six can be cut into two runs of two only by the middle block.

## Understand The Problem

- A block uses only pots that still have flowers.
- The block may go past pot `n - 1` to pot `0`.
- A move is a first pot plus a length.

> **Note:** An empty pot separates the flowers on its two sides for ever.

## Coming Up With The Solution

### Example 1: two runs

Allow only length 1 and take one run of 2 flowers and one run of 1. A run of L then has value L mod 2, so the values are 0 and 1, and the XOR is 1. Plucking the single flower leaves a total of 0: one move. Plucking either flower of the run of 2 leaves runs of 1 and 1, total 0: two moves. So there are 3 winning moves.

**Why this example?** It shows that moves in a run of value 0 can win too.

### Brute force

Search all sets of empty pots, which is exponential and fails beyond about 20 pots.

### Optimal

A run of length L is a game of its own. A block of length s at offset i leaves runs of i and L - s - i, so its value is g(i) XOR g(L - s - i), and g(L) is the smallest value not reached. This table costs about n² times t. Several runs combine by XOR, and a move wins when the two new values equal the XOR of all other runs. If no pot is empty, there is no run yet: every first move turns the circle into a line of n - s, so count n moves for each s with g(n - s) = 0.

## Writing The Solution

Read the input, call `countWinningMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-flower-bed-pluck-blocks-run]]

The time complexity is O(n² · t) and the extra space is O(n).

Common mistake: treating the circle as a line that starts at pot 0.

**A circle becomes a line after its first cut.**
