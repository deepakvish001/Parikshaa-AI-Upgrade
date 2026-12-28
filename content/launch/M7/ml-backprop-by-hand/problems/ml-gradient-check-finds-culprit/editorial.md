## Problem

**Measure the slope of the loss for every parameter and name the claimed gradient that is furthest from it.**

```text
Input               Output
2                   W1 1 0 0.250000
1 2 1 1 0.001 0.1   none 0.090909
2 1
0
0
0
0
1
1
4
1.5
2
0
2
1 1 1 1 0.001 0.2
1
3
0
0
0
1
0
0
0
-4.4
```

In case 1 the second entry of `W1` has the slope 2 and the claim 1.5, so the error is 0.5 / 2 = 0.25; all other claims fit.

## Understand The Problem

- The loss is a sum over outputs and a mean over rows.
- The error is relative, so gradients of all sizes are judged alike.
- The number 0.001 keeps the division safe when both slopes are near 0.

> **Note:** This check costs two forward passes for each parameter. People use it on a tiny network to test the code, never while training.

## Coming Up With The Solution

### Example 1: one weight, one square

Take L(w) = w * w at w = 3 with the step 0.1. The losses are 9.61 and 8.41, the difference is 1.20, and 1.20 / 0.2 = 6. The true slope is 6 as well. From one side only, (9.61 - 9) / 0.1 = 6.1.

**Why this example?** It shows that looking from both sides removes the error that the bend of the curve makes.

### Brute force

The same measurements with loops over rows, units and outputs. With 600 parameters and 600 rows that is hundreds of millions of steps.

### Optimal

Write the loss with two matrix products. For each entry, store the old value, measure at plus and minus `eps`, write the old value back, and compute the relative error. Keep the largest error with its name and place, and compare it with the limit only at the end.

## Writing The Solution

Read the input, call `find_culprit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n * h * (d + k)) for q parameters and the extra space is O(n * (h + k)).

Common mistake: Not putting the entry back exactly. Then every later slope is measured on a network that has moved.

**Trust a hand-written gradient only after the loss itself agrees.**
