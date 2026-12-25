## Problem

**Count the crop patches whose every square is recorded farmland.**

```text
Input   Output
3 4     1
1100
1001
0011
1100
0001
0111
```

The top left patch has 2 squares, both recorded. The other patch has 4 squares and one of them is not recorded, so it does not count. The answer is 1.

## Understand The Problem

- The patches come from `crop` only, joined by sides.
- A patch is clean only when all its squares are `1` in `record`.
- Recorded land without a crop plays no part.

> **Note:** The farmland in `record` may be one piece or many. It does not matter, because each square is checked on its own.

## Coming Up With The Solution

### Example 1: a long patch with a hole in the record

Take one row, `crop` = `1111011` and `record` = `1101111`. The first patch has 4 squares, and its third square is not recorded, so it fails. The second patch has 2 recorded squares, so it counts. The answer is 1.

**Why this example?** The bad square sits in the middle of the first patch. Walking must go on past it.

### Brute force

Give each crop square its own number and let neighbours keep copying the smaller number until nothing changes. On a long winding patch of 250000 squares this needs a very large number of passes, so it is far too slow.

### Optimal

Every square belongs to exactly one patch, so walk each patch once. Start at any unvisited crop square, set a flag to clean, and search its neighbours with a stack. If a square has `0` in `record`, clear the flag but keep searching. After the search, add the flag to the answer. Each square is taken once, so the work is `R · C`.

## Writing The Solution

Read the input, call `countInside`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-crop-patches-inside-re-run]]

The time complexity is O(R · C) and the extra space is O(R · C).

Common mistake: leaving the search as soon as a bad square is found. The unvisited rest of that patch later looks like a new patch.

**Finish the whole island first, then judge it.**
