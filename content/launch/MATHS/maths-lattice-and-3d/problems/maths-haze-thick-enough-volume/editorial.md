## Problem

**Find the volume of space inside at least k of the boxes.**

```text
Input         Output
3 2           7
0 0 0 2 2 2
1 0 0 3 2 3
1 1 1 4 3 4
```

Slicing along z gives four slabs with thick areas 2, 3, 2 and 0, each of thickness 1, so the volume is 7.

## Understand The Problem

- Boxes are solid and axis aligned.
- Touching gives no volume.
- A place covered many times is still counted once.

> **Note:** The largest volume is 10^18. It fits in 64 bits; JavaScript needs `BigInt` for the sum.

## Coming Up With The Solution

### Example 1: two squares of haze

Think of boxes of height 1: one covers 0 to 3 in x and y, another 2 to 5. With k = 2 only the square from 2 to 3 counts, so the volume is 1. With k = 1 it is 9 + 9 - 1 = 17.

**Why this example?** The overlap is counted once for k = 1, and it is the whole answer for k = 2.

### Brute force

Cut at all sides into blocks and test each block with each box. With 100 boxes there are about 8 million blocks and 800 million tests.

### Optimal

Between two neighbouring z sides nothing changes, so volume = area times thickness. Inside a slab, between two neighbouring x sides, only intervals on y remain. Their ends are sorted once at the start. Walk them with a counter of open boxes and add the gap before each end if the counter is at least k. That is n^3 steps in all.

## Writing The Solution

Read the input, call `thickVolume`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-haze-thick-enough-volume-run]]

The time complexity is O(n^3) and the extra space is O(n).

Common mistake: taking the stretch from the first to the last thick point, or keeping areas in 32 bits.

**Cut where something changes; between cuts one dimension disappears.**
