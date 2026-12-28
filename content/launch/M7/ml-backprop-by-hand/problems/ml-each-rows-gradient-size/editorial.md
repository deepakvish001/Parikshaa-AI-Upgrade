## Problem

**Measure the gradient of every single row, shorten the long ones to the limit and add all rows up, without storing a gradient per row.**

```text
Input     Output
1         1.000000 3.000000
2 1 1.5   0.500000 -0.500000
2 2       0.250000 -0.250000
1 0       -0.250000 0.250000
4 1
0 0
0 0
0 0
0 1
```

Row 2 has the input 4, 1 and the gradient 0.5, -0.5 at the scores: (16 + 1 + 1) · 0.5 = 9, so its size is 3 and it is halved.

## Understand The Problem

- One size covers all layers and all b's together.
- A row below the limit is not stretched.
- The result is a sum, so nothing is divided by `n`.

> **Note:** Clipping row by row is the heart of private training, where no single person's data may show in the model.

## Coming Up With The Solution

### Example 1: one row, one layer

Let the input be 1, 2 and the gradient at Z be 3, 4. The table of the weights is 3, 4 and 6, 8; its squares add up to 9 + 16 + 36 + 64 = 125. The short way: (1 + 4) · (9 + 16) = 125. The b adds 25 more, which is the same as (5 + 1) · 25 = 150.

**Why this example?** It shows both ways side by side, with b as an input that is always 1.

### Brute force

Build the whole gradient of each row, measure it and add it. A loop over 20,000 rows is slow, and keeping all of them needs 3 GB.

### Optimal

The gradient of $W_l$ from one row is an outer product of its input and its gradient at $Z_l$, so its sum of squares is the product of two sums. One pass there and back gives both for all rows. Add over the layers, take the root and find each row's factor. The clipped sum needs no second pass: multiply each row at $Z_l$ by its factor before the product with the inputs.

## Writing The Solution

Read the input, call `calm_gradient`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · P), P the number of all weights, all in matrix products and the extra space is O(n · units + P).

Common mistake: Shortening the total at the end. One loud row has then already pushed the others aside.

**Two short lists know the size of the whole table.**
