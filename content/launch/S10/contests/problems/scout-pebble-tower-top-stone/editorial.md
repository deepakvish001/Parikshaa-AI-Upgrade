## Problem

**For many parts of a row, find the single cell left after repeatedly taking the XOR of neighbours.**

```text
Input   Output
5 4     1001
10110
1 2
1 3
3 4
1 5
```

10 gives 1, 101 gives 0, 11 gives 0 and 10110 gives 1, so the answer is 1001.

## Understand The Problem

- The part with `d = r - l` builds a tower of `d` floors above the bottom.
- The row is never changed by a question.
- The answers are written as one string.

> **Note:** A pebble counts when the number of paths from it to the top is odd.

## Coming Up With The Solution

### Example 1: a tower of height 2

Take 1 0 1 as the bottom. The next floor is 1 1, the top is 0. The paths from the three pebbles are 1, 2 and 1, so only the two end pebbles count: 1 XOR 1 = 0.

**Why this example?** It shows that the middle pebble arrives twice and cancels itself.

### Brute force

Building every tower takes about d² / 2 steps, far too slow for long parts.

### Optimal

The number of paths from offset i is C(d, i). By Lucas, it is odd exactly when every 1 bit of i is in d. So the top is the XOR over all submasks i of d. Keep the whole row as bits: bit s of B(d) is the top of the tower of height d starting at s. Adding a new highest bit 2^k to d gives B = B XOR (B shifted by 2^k). Arrange the needed heights as a tree where the parent of d drops its highest bit, and walk it once. Each node costs n / 64 word operations.

## Writing The Solution

Read the input, call `topStones`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:scout-pebble-tower-top-stone-run]]

The time complexity is O(2^17 · n / 64 + q) and the extra space is O(17 · n / 64 + q).

Common mistake: walking over all submasks for every part, which explodes when d is like 65535.

**Parity of binomials is a subset test on bits.**
