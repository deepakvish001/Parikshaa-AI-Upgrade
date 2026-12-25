## Problem

**Count the walls between two non-neighbouring corners whose two pieces differ in area by at most D.**

```text
Input   Output
4 1     2
0 0
4 0
4 4
0 4
```

In the square, each diagonal leaves 8 on both sides, so the answer is 2.

## Understand The Problem

- The corners come anticlockwise and the polygon is strictly convex.
- A wall is a diagonal, never a side.
- The answer can be as large as about 800 million, and doubled areas near 10^15 need 64 bits.

> **Note:** The condition is the same from both sides of a wall, so counting from each end and halving is safe.

## Coming Up With The Solution

### Example 1: a four-corner field

Take corners (0,0), (3,0), (2,1), (0,1). The area is 2.5. One diagonal leaves 1.5 and 1, a difference of 0.5. The other leaves 1 and 1.5 as well. With D = 0 neither is accepted, and with D = 1 both are.

**Why this example?** It shows that areas can end in one half, so integers must be doubled.

### Brute force

Try every pair of stones and keep the area as the second one walks. With 40000 stones that is about 800 million pairs.

### Optimal

Let T be twice the whole area and a be twice the piece from stone i to stone j going anticlockwise. The wall is accepted when |2a − T| ≤ 2D. For a fixed i, a grows as j moves on, so the accepted j form one block. When i moves forward, a for the same j shrinks, so the block only moves forward. Prefix sums of the shoelace formula give a in one step.

## Writing The Solution

Read the input, call `countCuts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dividing-the-panchayat-field-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: dividing areas by 2 and using floating numbers, then missing walls that differ by exactly D.

**In a convex polygon, the area cut off by a diagonal is monotone in each end.**
