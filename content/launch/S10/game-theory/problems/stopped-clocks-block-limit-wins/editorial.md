## Problem

**Count the limits for which the player to move has a lost position.**

```text
Input   Output
2 10    3
2 2
4 4
```

Clocks 2 and 4 are stopped. Their values are equal for limits 1, 2 and 3 only.

## Understand The Problem

- Flipping twice undoes a flip.
- A move may turn running clocks into stopped ones.
- M and the positions can be huge.

> **Note:** Such flipping games split into one game per stopped clock.

## Coming Up With The Solution

### Example 1: three clocks

Stop clocks 1, 2 and 3. With L = 1 every value is 1, so the XOR is 1. With L = 2 or more the values are 1, 2, 1 and the XOR is 2. No limit is good.

**Why this example?** It shows that the value of clock 2 changes when the limit grows.

### Brute force

Compute every value by mex for every limit. With positions near 10^18 this is impossible.

### Optimal

A stopped clock x is worth the mex, over block lengths up to L, of the XOR of the values of the other clocks in the block. A small program shows the pattern: lowbit(x), capped at P, the highest power of two not above L. So all L from P to 2P - 1 behave alike. XOR over 1..x: the number of values 2^b with 2^b < P has the parity of bit b of x XOR (x >> 1). The number of values equal to P is x >> log P, whose parity is x AND P. Both pieces can be XORed over all ranges first, so each P costs one step.

## Writing The Solution

Read the input, call `countLimits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stopped-clocks-block-limit-win-run]]

The time complexity is O(m + 60) and the extra space is O(1).

Common mistake: forgetting the cap, or counting a whole block past M.

**Print small Grundy values before you guess a formula.**
