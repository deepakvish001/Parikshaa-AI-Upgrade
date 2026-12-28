## Problem

**Turn even spins into spins that follow a weight curve, and guess the area under the curve from the share that survives.**

```text
Input             Output
1                 2 0.500000000 5.000000000 1.000000000 1.800000000
4 3 0 2 5
1 0 1
0.1 0.5 0.9 0.6
0.5 0.3 0.8 0.6
```

Two of the four heights fall under the curve, so half the box of area 10 is guessed to be under it: 5. The true area is 4.67.

## Understand The Problem

- `coef` starts with the plain number, not with the highest power.
- One spin with the curve above the lid makes the answer `None`.
- `kept` may be empty; then `rate` and `total` are 0.

> **Note:** Why does it work? The points fall evenly in the box. The ones under the curve are even there too, so a place where the curve is twice as high holds twice as many of them.

## Coming Up With The Solution

### Example 1: a ramp

Take $w(x) = x$ from 0 to 4 with lid 4 and three spins at places 1, 2, 3 with heights 2, 1, 2.8. The weights are 1, 2, 3. The first is thrown back and two are kept. The rate is 2/3, the box 16, the guess 10.67; the true area is 8.

**Why this example?** The low place loses its spin and the high places keep theirs, which is what the ramp asks for.

### Brute force

One loop over the spins with an `if` is right. It is as many steps as the array way, but each one runs in slow Python.

### Optimal

Work out all places, then all weights by multiplying the powers of each place by `coef` and adding along the row. If any weight is above `lid`, stop. Then `lid * v < weight` is a mask: it picks the places, and its mean is the rate.

## Writing The Solution

Read the input, call `keep_spins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k) and the extra space is O(n).

Common mistake: Not testing the lid. The code runs without any error, but the places above the lid come up too rarely and nobody notices.

**A loose lid only wastes spins; a low lid gives wrong answers.**
