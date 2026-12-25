## Problem

**Find the largest width of a row, counting the empty slots inside it.**

```text
Input   Output
6       4
2 3
4 0
0 5
6 0
0 0
0 0
```

Row 3 holds junctions in slots 0 and 3. Slots 1 and 2 are empty but counted, so the width is 4.

## Understand The Problem

- Width is last slot minus first slot plus 1, not the number of junctions.
- Only rows matter. Two junctions in different rows are never compared.
- The final answer is small, but raw slot numbers need thousands of bits on a deep map.

> **Note:** Only differences inside one row are needed, so any common amount may be subtracted from a whole row.

## Coming Up With The Solution

### Example 1: a gap that grows

Put junction A on top with B on the left and C on the right. Give B only a left child D and C only a right child E. Then D is in slot 0 and E in slot 3, so that row has width 4. A left child of D and a right child of E would sit in slots 0 and 7, width 8.

**Why this example?** The same number of junctions gives a much wider row as the gap moves down.

### Brute force

Keep exact slots as big integers, and for each row look through all junctions. A map of 30000 rows means 900 million looks.

### Optimal

Walk the map row by row in left to right order. The first and last items of a row give its width. Before building the next row, subtract the first slot of this row from each slot, so the next row starts near zero. Since the width is at most 2·10^9, the new slots stay below 4·10^9, which fits in a 64-bit integer. Every junction is handled once.

## Writing The Solution

Read the input, call `widestRow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-railway-widest-signal-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using 32-bit slots or floating numbers without shifting. It works on small trees and fails on a deep thin one.

**Keep positions relative to the row, not to the whole tree.**
