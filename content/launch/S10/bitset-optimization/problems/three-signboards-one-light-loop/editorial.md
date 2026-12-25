## Problem

**Find the cheapest three signboards that are wired pairwise.**

```text
Input         Output
5 6           9
10 10 1 4 4
1 2
2 3
1 3
3 4
4 5
3 5
```

The wires form two triangles, 1-2-3 and 3-4-5. Their costs are 21 and 9, so the answer is 9.

## Understand The Problem

- A loop of three needs all three wires.
- Only the boards are paid for.
- Three costs of 10^9 do not fit in a 32-bit int.

> **Note:** Every loop contains a wire, so trying each wire with its best third board misses nothing.

## Coming Up With The Solution

### Example 1: two loops on a shared wire

Take costs 5, 5, 50, 2 with wires 1-2, 1-3, 2-3, 1-4 and 2-4. For wire 1-2 the common boards are 3 and 4. Board 4 is cheaper, so the loop costs 12.

**Why this example?** The third board with the smaller number is not the cheaper one, which is why the numbering matters.

### Brute force

Try all triples of boards. For 3000 boards that is about 4.5 billion triples.

### Optimal

Sort the boards by cost and give them new numbers in that order. Keep the neighbours of each board in a bitset. For every wire, AND the two bitsets; the first set bit is the cheapest board wired to both ends. That costs about 47 word operations for each wire.

## Writing The Solution

Read the input, call `cheapestLoop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:three-signboards-one-light-loo-run]]

The time complexity is O(n log n + m · n / 64) and the extra space is O(n² / 64).

Common mistake: stopping at the cheapest wire that lies on some loop. Its third board can be very costly.

**Number the nodes by what you want, and the first set bit picks it for you.**
