## Problem

**Rewrite every box in the wanted form after cutting it to the image, and flag the boxes of which nothing is left.**

```text
Input                     Output
2                         0.0000 10.0000 30.0000 30.0000 1
2 centre corners 100 60   0.0000 0.0000 0.0000 0.0000 0
10 20 40 20               40.0000 15.0000 20.0000 10.0000 1
120 30 20 20
1 corners centre 50 40
30 10 70 20
```

The box with centre 10 and width 40 starts at -10. The image starts at 0, so the box becomes 0 to 30. The box at 110 to 130 has both edges moved to 100, so its width is 0.

## Understand The Problem

- The same four numbers mean different boxes in different forms.
- Clipping moves edges, so the width, the height and the centre all change with it.
- A box that only touches the image from outside has width or height 0 and is empty.

> **Note:** Detection libraries do not agree on one form. Reading a centre as a corner gives no error message, only boxes that sit half a car away.

## Coming Up With The Solution

### Example 1: a car at the right edge

The image is 50 wide and 30 high. A box in `corner_size` form is 40, 5, 20, 10. Its edges are 40, 5, 60, 15. Clipping moves 60 to 50. The new width is 10 and the height 10, so the `centre` form is 45, 10, 10, 10.

**Why this example?** The centre moved from 50 to 45, which shows that the old centre cannot be kept.

### Brute force

Handle one box at a time with plain numbers. The number of steps is the same, but each one is a slow Python step.

### Optimal

Three input forms and three output forms make nine pairs. Going through the edges leaves only three ways in and three ways out. Take the columns, find the edges, clip the x edges by the width and the y edges by the height, then find the sizes again. The flags come from both sizes.

## Writing The Solution

Read the input, call `convert_boxes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Testing the area alone. Two negative sizes multiply to a positive number.

**Do the work on the edges, and write the wanted form at the very end.**
