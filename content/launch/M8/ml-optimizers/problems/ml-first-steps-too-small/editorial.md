## Problem

**Move the weights with two corrected running averages, and tell how long the first steps would be without the correction.**

```text
Input               Output
1                   2.9000000
1 1 1 1             0.0200000
0.1 0.9 0.75 1e-8
3
2
```

The corrected averages are 2 and 4, exactly the gradient and its square, so the step is the rate 0.1. The bare ones are 0.2 and 1, which gives 0.02.

## Understand The Problem

- Steps are counted from 1; with 0 the first division would be by zero.
- `eps` is added to the root, not under it.
- The lengths use the same averages but no division at all.

> **Note:** Without the correction the first steps can be too short or too long. With 0.9 and 0.999 the first one is 0.1 / 0.0316, about 3.2 times too long.

## Coming Up With The Solution

### Example 1: the same gradient twice

Take gradients 4 and 4, `beta1` = 0.5, `beta2` = 0.75. Step 1: m = 2, v = 4; divided by 0.5 and 0.25 they are 4 and 16. Step 2: m = 3, v = 7; divided by 0.75 and 0.4375 they are 4 and 16 again.

**Why this example?** When every gradient is the same, a fair average must be that gradient from the first step on.

### Brute force

Handle each weight of each step alone. With 20 million weight steps, plain Python needs many seconds.

### Optimal

The steps depend on one another, so the loop over them stays. Inside a step the weights are independent: update `m` and `v` as arrays, take the length from them while `t ≤ k`, then divide copies by their shares and move.

## Writing The Solution

Read the input, call `train`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T · d) and the extra space is O(d).

Common mistake: Storing the divided averages in `m` and `v`. The next step then fades and divides them again, and they grow too large.

**Correct a copy for the move, and carry the plain average on.**
