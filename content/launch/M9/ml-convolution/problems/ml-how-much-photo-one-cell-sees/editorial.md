## Problem

**Follow one output cell back through a stack of layers and say which pixels it can see.**

```text
Input     Output
1         4 7 2 0.000000
7 2 2     0 3
3 2 1 1   3 6
3 1 1 1
0 3
```

Cell 0 reads one padding place and the first two cells, which see pixels 0-1 and 1-3, so its box is 0 to 3; on a strip without ends it would be 7 wide.

## Understand The Problem

- The field, jump and centre ignore the ends of the strip.
- The box does not: only real pixels count.
- Padding in a middle layer is empty, so it hides whatever lies below it.

> **Note:** Engineers use these numbers to check that a network can see a whole plate before they train it.

## Coming Up With The Solution

### Example 1: a strip of 8 pixels

Layer one is `(2, 2, 0, 1)`: 4 cells see 0-1, 2-3, 4-5, 6-7. The field is 2, the centre 0.5 and the jump 2. Layer two is `(3, 1, 0, 1)`. Its kernel spans 2 steps of 2 pixels, so the field is 2 + 4 = 6 and the centre 0.5 + 2 = 2.5. Its cell 1 reads the cells 1, 2, 3 and sees 2 to 7.

**Why this example?** It shows that a kernel in layer two steps in jumps, not in pixels.

### Brute force

Walk back from every asked cell with the set of places it reads. With 60,000 cells and views of thousands of pixels that is far too slow.

### Optimal

Go forward once. Before a layer, each cell knows the smallest and the largest pixel behind it. A new cell takes the smallest and largest over the real places it reads, and nothing if all are padding. A table of places of shape `(size, k)` does this for all cells together. Along the way, `field` grows by `d(k-1)` jumps, `centre` moves by `d(k-1)/2 - p` jumps, and only then the jump is multiplied by the stride.

## Writing The Solution

Read the input, call `view_of_cells`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k L) and the extra space is O(n k).

Common mistake: Cutting the field at 0 and `n - 1`. That lets a padding cell see pixels that the stride left over.

**Measure the view with the jump, but find the real box layer by layer.**
