## Problem

**Train a rule with a street from small batches, with steps that get smaller and weights that may not get too long.**

```text
Input          Output
1              0.222222222 0.666666667
2 1 3 1 0.25
1 1
-2 -1
0
1
0
```

The weight goes 4, cut to 2, then 1, then 2/3. At 2/3 the first bus pays 1/3 and the second pays nothing.

## Understand The Problem

- Rows with a margin of 1 or more give no push, but the weights still shrink.
- The margins use the weights from before the shrink.
- The cost at the end is over all rows, also those that were in no batch.

> **Note:** At step 1 the factor $1 - 1/t$ is 0, so the starting weights are forgotten at once. The first pushes are huge when `lam` is small, and the limit on the length repairs that.

## Coming Up With The Solution

### Example 1: one row, two steps

The row is 1 with label 1, `lam` is 0.5, so the limit is 1.414. Step 1: size 2, the weight is 2, cut to 1.414. Step 2: the margin is 1.414, no push, the weight is half of it, 0.707. The cost is 0.125 + 0.293 = 0.418.

**Why this example?** It shows the cut and a step that only shrinks.

### Brute force

Loops over steps, batch rows and numbers. A large test needs about 5 million multiplications and as many additions. Plain Python can do that, but NumPy is many times faster.

### Optimal

Multiply each row by its label once, before the loop. In a step take `rows = signed[batch]`; a repeated index repeats the row. `rows @ w` gives all margins, and the true or false array times `rows` adds only the close ones. Divide by `lam * t * k`. Then check the length. The steps must stay a loop, because each one starts from the weights of the last.

## Writing The Solution

Read the input, call `train_with_shrinking_steps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T · k · d + n · d) and the extra space is O(n · d).

Common mistake: Taking the mean over the close rows only. When few rows are close the push should be weak; that mean makes it strong again.

**Look, shrink, push, cut: always in this order.**
