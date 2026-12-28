## Problem

**Run a stack of small convolutions with a ReLU after each, pool the result, and compare its view and weights with one large kernel.**

```text
Input                Output
1                    1 1 2
1 3 5 2              8.0000 6.0000
1 1                  5 18 25
1 2 5 0 3
4 4 1 2 0
0 3 3 6 1
0 0 0 -1 1 0 0 0 0
0
0 0 0 0 1 0 0 2 0
-1
```

Two layers see 5 by 5 pixels with 9 + 9 = 18 weights; one kernel of that size has 25.

## Understand The Problem

- The border of zeros keeps rows and columns, so layers can be stacked freely.
- The view grows by 2 for each layer: 3, 5, 7, 9.
- `small` depends on the channel counts in the middle, `big` only on the first and the last.

> **Note:** Fewer weights are not promised. With many channels in the middle the small stack can cost more than the big kernel; the formula tells, not the rule of thumb.

## Coming Up With The Solution

### Example 1: a row of five pixels

One place after layer 2 reads places 2, 3, 4 of the layer before. Place 2 reads pixels 1, 2, 3 and place 4 reads 3, 4, 5. Together that is pixels 1 to 5, not 6 of them, because the windows overlap.

**Why this example?** It shows the 2 that every layer adds: one pixel on each side.

### Brute force

Loop over every place, channel and weight. The largest test needs over 40 million multiplications, too many for plain Python.

### Optimal

Put a border of zeros round the maps, take all windows with `sliding_window_view`, and move the channel axis behind the places. Now each row of the table holds the I · 9 numbers one place reads, and one matrix product with the kernels gives all outputs. Cut below zero, go on. The pool is a reshape into pairs and a maximum.

## Writing The Solution

Read the input, call `small_stack`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(sum of O I H W), as one matrix product a layer and the extra space is O(I H W).

Common mistake: Leaving out the ReLU between the layers. Two linear layers are one linear layer, so nothing is won by stacking.

**Small steps with a bend after each see as far as one big step and learn more for less.**
