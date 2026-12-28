## Problem

**Measure how unsure the writer is at each step, and find the first stretch where it is almost sure for `r` steps in a row.**

```text
Input                         Output
1                             2.000000 1.000000 0.000000 0.468996
4 4 2 0.900                   4.000000 2.000000 1.000000 1.384145
0.2500 0.2500 0.2500 0.2500   2
0.5000 0.5000 0.0000 0.0000
1.0000 0.0000 0.0000 0.0000
0.9000 0.1000 0.0000 0.0000
```

The entropies are 2, 1, 0 and 0.469. The line is 0.9, so steps 2 and 3 form the first stretch of length 2.

## Understand The Problem

- The base of the logarithm is 2, so the answer is in bits.
- Two to the power of the entropy turns bits back into a number of choices.
- The answer is the step where the stretch begins, not where it is noticed.

> **Note:** Low entropy alone is no fault. After "once upon a" almost any writer is sure of the next word. Only many such steps together look like a loop.

## Coming Up With The Solution

### Example 1: five steps

The entropies are 0.3, 1.2, 0.4, 0.2, 0.1, the line is 0.5 and `r` is 3. The counter goes 1, 0, 1, 2, 3. It reaches 3 at step 4, so the stretch began at step 4 - 3 + 1 = 2.

**Why this example?** The first low step stands alone, so the counter has to go back to 0.

### Brute force

For every first step, look at the next `r` steps again. With 60,000 steps and `r` of 30,000 that is up to 900 million looks.

### Optimal

Put 1 where the chance is 0; its logarithm is 0, so the word adds nothing. Multiply by the chances, sum over the words and change the sign: all entropies come at once. Then one counter walks over the steps. It grows by 1 under the line and falls to 0 otherwise. The first time it is `r`, the answer is known.

## Writing The Solution

Read the input, call `read_run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m n) and the extra space is O(m n).

Common mistake: Trusting 0 times the logarithm of 0. NumPy makes it `nan`, one such word spoils the whole row, and `nan` is never under the line.

**Entropy tells how open the choice is, and only a run of low values tells you the writer is stuck.**
