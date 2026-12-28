## Problem

**Make a photo again with other numbers of rows and columns, by copying the covering pixel or by blending the four nearest ones.**

```text
Input             Output
2                 20.000000 32.500000 57.500000 70.000000
2 2 1 1 4 blend   7.000000 4.000000
10 50
30 90
1 3 1 1 2 near
7 9 4
```

One new row between two old ones gives the averages 20 and 70, and the four new columns slide from 20 to 70 with the ends held still.

## Understand The Problem

- Heights and widths have their own scale: `H / H2` and `W / W2`.
- A colour is blended only with the same colour.
- In "blend" a new pixel outside the outer centres takes the border value.

> **Note:** Copying keeps edges hard and shows blocks when a photo grows. Blending looks smooth but softens the edges a little.

## Coming Up With The Solution

### Example 1: four pixels into three

The row 0, 40, 80, 100 becomes three pixels. The points are 0.667, 2 and 3.333. Copying takes pixels 0, 2 and 3: 0, 80, 100. For blending take off 0.5: 0.167, 1.5 and 2.833. That gives 6.667, 60 and 96.667.

**Why this example?** The middle point lies exactly on the line between two pixels, where the two ways differ most.

### Brute force

Visit each new pixel in a loop and compute its place and its four weights again. It is right, but in Python every pixel pays for the slow loop.

### Optimal

The place of a row does not depend on the column. So work out one array of row numbers with weights and one of column numbers with weights. Picking with these arrays gives whole photos. Blend the columns first, then the rows, and let the weights spread over the colours by their shape.

## Writing The Solution

Read the input, call `new_size`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H2 · W2 · C) and the extra space is O(H2 · W2 · C).

Common mistake: Using `i * H / H2`. It lines up corners, not centres, and the photo moves by part of a pixel.

**Put the centres in place first; the rest is picking and mixing.**
