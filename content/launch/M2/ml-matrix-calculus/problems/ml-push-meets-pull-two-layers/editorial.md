## Problem

**For many points, find how the outputs answer to a move of the inputs, and how a mix of outputs answers to each input.**

```text
Input         Output
1             0.500000000
1 2 2 1       10.000000000 8.000000000
1.00 2.00
3.00 0.00
-5.00 -3.00
2.00 1.00
1.00 2.00
1.00 -1.00
4.00
```

Both hidden numbers sit at 0, where the curve has the slope 1/2, so each trip is halved in the middle.

## Understand The Problem

- Push and pull use the same slopes, taken at the same point.
- `b` is in neither product, but it decides where the slopes are taken.
- The pull has the shape of an input, the push the shape of an output.

> **Note:** One pull gives the slope of a single number for all `d` inputs at once. That is why training goes backwards: the loss is one number and the inputs are many.

## Coming Up With The Solution

### Example 1: a chain of single numbers

Take W1 = 3, slope 0.5, W2 = 4, so J is 6. A push of 2 becomes 6, then 3, then 12. A pull of 5 becomes 20, then 10, then 30. Check: 5·12 = 60 = 2·30.

**Why this example?** With one number a layer you can see that both trips multiply by the same three factors, in opposite order.

### Brute force

Write out J, `m` times `d` entries for each point, and multiply. With 14000 on both sides it does not fit in memory.

### Optimal

J is `W2`, a diagonal matrix of slopes, and `W1` multiplied together. Multiply from the vector's side and every step is a vector. The slope is $1 / (1 + e^{-a})$; for a negative a use $e^a / (1 + e^a)$, so that `exp` only gets numbers up to 0.

## Writing The Solution

Read the input, call `push_and_pull`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n h (d + m)) and the extra space is O(n (d + h + m)).

Common mistake: Taking the slope at $\phi(a)$, the number after the curve. The slope belongs to what goes in, a.

**Never build the table when all you want is the table times a vector.**
