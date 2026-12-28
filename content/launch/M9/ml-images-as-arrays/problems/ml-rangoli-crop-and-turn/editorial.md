## Problem

**Do a list of crops, mirrors, turns and frames on a photo, in the given order.**

```text
Input               Output
2                   2 1 1
2 3 1 2             1
1 2 3               2
4 5 6               3 4 3
turn 1              0 0 0 0 0 0 0 0 0 0 0 0
crop 0 1 2 1        0 0 0 40 50 60 10 20 30 0 0 0
1 2 3 2             0 0 0 0 0 0 0 0 0 0 0 0
10 20 30 40 50 60
mirror
pad 1 0
```

The 2 x 3 photo turns into a 3 x 2 one with rows 4 1, 5 2 and 6 3. The crop from row 0, column 1 then keeps 1 and 2.

## Understand The Problem

- Row comes before column, in the array and in the crop box.
- A crop box counts in the photo as it is at that moment.
- The channel axis never moves.

> **Note:** A quarter turn swaps height and width. On a square photo a mistake in this swap stays hidden, so test on one that is not square.

## Coming Up With The Solution

### Example 1: a strip of three

The photo is one row: 7, 8, 9. A mirror gives 9, 8, 7. One clockwise turn stands it up: 9 on top, then 8, then 7. A crop of 2 rows from row 1 leaves 8 and 7.

**Why this example?** One row is enough to see which way a turn goes: the left end goes to the top.

### Brute force

Build a new list pixel by pixel for every step. It is correct, and only slower than whole array operations.

### Optimal

Keep the current photo in one variable. A crop is a slice on both axes, with end = start + length. A mirror reads the column axis backwards. A turn is `np.rot90` with the sign of `k` changed; it takes any whole number. A frame is a new array filled with `v` that gets the photo in its middle. Only the frame copies numbers; the others just look at the same ones in another way.

## Writing The Solution

Read the input, call `edit_photo`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(sHWC) and the extra space is O(HWC).

Common mistake: Trusting `np.rot90` to turn clockwise. It turns the other way, and with two quarter turns you would never notice.

**Name the axis first, then the operation is one line.**
