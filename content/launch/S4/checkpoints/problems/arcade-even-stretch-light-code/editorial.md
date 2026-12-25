## Problem

**Count the blocks of even length whose XOR equals `k`.**

```text
Input     Output
4 3       3
1 2 1 2
```

With numbers 1, 2, 1, 2 and `k` = 3, the three neighbouring pairs all give 3. No block of length 4 does.

## Understand The Problem

- A block is a run of rounds next to each other.
- Both conditions must hold: the XOR and the even length.
- The answer can be near `2.5 · 10^9`.

> **Note:** XOR is its own undo, so the XOR of a block is the XOR of two prefix values.

## Coming Up With The Solution

### Example 1: matches of both lengths

Take `k` = 0 and numbers 4, 4, 0. The prefix values are 0, 4, 0, 0. Position 2 matches position 0: even, counts. Position 3 matches position 0: length 3, no. Position 3 matches position 2: length 1, no. Position 3 and position 1 do not match. The answer is 1.

**Why this example?** The same prefix value appears three times, but only one pair of them is an even distance apart.

### Brute force

Try every start, extend the block and keep its XOR. About `n^2 / 2` = `5 · 10^9` steps.

### Optimal

Let `p[i]` be the XOR of the first `i` numbers. The block after `l` up to `r` has XOR `p[l] ^ p[r]`, so we need `p[l] = p[r] ^ k`. Its length `r - l` is even exactly when `l` and `r` are both even or both odd. So keep two count tables, one per parity. Walk once: first add the number of earlier matches from the table of this parity, then put the current prefix into it. Position 0 with value 0 goes into the even table at the start.

## Writing The Solution

Read the input, call `countEvenMatches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:arcade-even-stretch-light-code-run]]

The time complexity is O(n) and the extra space is O(2^17).

Common mistake: forgetting position 0, which loses every block that starts at round 1.

**An extra condition on the length becomes an extra key for the table.**
