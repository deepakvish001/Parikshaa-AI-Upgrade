## Problem

**Water rises and falls on ranges. Count how many new flood marks were painted in a range.**

```text
Input      Output
4 7        2
2053       2
1 1 4 3    6
2 1 4
1 2 3 -2
1 1 3 4
2 2 4
1 3 4 1
2 1 4
```

The first rise passes the marks 2 and 0, but only reaches 3. The second rise passes two marks again and only reaches 5. The last one passes two more.

## Understand The Problem

- One event paints at most one mark in each underpass.
- Water exactly at the mark is not a new mark.

> **Note:** A fall never paints anything, but it moves the water away from the mark.

## Coming Up With The Solution

### Example 1: two groups that meet

Take `g` = 0, 0, -3 and let the water rise by 2. Only the first two pass 0, so 2 marks, and `g` is 0, 0, -1. A rise by 1 paints those two again and the third only reaches 0. Now all three are equal, and the next rise paints 3 marks at once.

**Why this example?** It shows when one group acts alone and when two groups become one.

### Brute force

Change each underpass by itself. That is 450000 · 20000 = 9 billion steps.

### Optimal

Keep `g` = water minus mark. An event makes it `min(0, g + v)`. For each block store the largest `g`, its count, the second largest, and the number of marks. If `largest + v ≤ 0`, just add `v`. If `second + v < 0`, only the largest group passes 0: it moves to 0 and each of its places gets one mark, all by one tag. Else go down. There two different values both become 0, and this pays for the extra steps. A child takes the marks of a tag only if it has the largest value of the block.

## Writing The Solution

Read the input, call `floodMarks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:underpass-flood-marks-run]]

The time complexity is O((n + q log n) log n) amortized and the extra space is O(n).

Common mistake: comparing the two halves again after the left one has already been changed. Decide first which halves hold the largest value.

**A record is easier to follow as a distance that never goes above 0.**
