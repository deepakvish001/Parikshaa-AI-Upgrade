## Problem

**Cover all squares except the two diyas with 2-square tiles.**

```text
Input   Output
2 5     YES
1 1     **RLD
1 2     RLRLU
```

The floor has 10 squares, 8 are free, and the diyas are neighbours, so their colours differ.

## Understand The Problem

- A tile always covers one black and one white square of a chess colouring.
- So the free squares must be half black and half white.
- A single row or column has no way round, so it needs its own check.

> **Note:** When both sides are at least 2 and the total is even, one closed walk visits every square.

## Coming Up With The Solution

### Example 1: a two by three floor

Floor 2×3, diyas on (1,2) and (1,3). The closed walk is (1,1), (1,2), (1,3), (2,3), (2,2), (2,1). After the diya at (1,3) the free squares in order are (2,3), (2,2), (2,1), (1,1). Pair them two by two.

**Why this example?** The walk goes through the second diya too, and both pieces come out even.

### Brute force

Backtrack over all placements. It takes exponential time and works only on tiny floors.

### Optimal

With even rows (else turn the floor), go along row 1, snake through the rest except column 1, and come back up column 1. Cut this cycle after one diya. The other diya splits what remains into two paths whose ends have suitable colours, so both are even. Pair neighbours along the walk. In a single line, the pieces before, between and after the diyas must all be even.

## Writing The Solution

Read the input, call `layTiles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rangoli-floor-tiles-two-diyas-run]]

The time complexity is O(r·c) and the extra space is O(r·c).

Common mistake: trusting the colour count on a single row. Pieces of odd length cannot help each other there.

**A closed walk turns a two-dimensional tiling into pairing along a line.**
