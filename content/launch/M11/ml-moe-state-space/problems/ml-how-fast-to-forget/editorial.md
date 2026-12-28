## Problem

**Run a layer whose memory fades and is written at a speed that every word sets for itself.**

```text
Input   Output
1       1.386294 4.772589
2 2 1   3.119162 3.772589
1 2     3.119162
2 1     2.772589
0 0
0 0
0 0
1 0
0 1
1
0
0 1
```

The step size is log 2 for all. After word 1 the memory is 0.693147 and 1.386294. Word 2 halves the first and leaves the second, adds 2.772589 and 1.386294, and is read with C = 1.

## Understand The Problem

- The step size belongs to a channel, `B` and `C` to a memory place; the memory has both.
- The step size appears twice: it fades the old memory and scales what is written.
- The word is written first and the memory is read after that.

> **Note:** A filler word can choose a tiny step and leave the memory almost untouched.

## Coming Up With The Solution

### Example 1: one channel, one place

G = 0 and g = 0 give a step of 0.6931. Take P = 2, U = R = 1, D = 0. Word 1: memory 0.6931 x 1 x 1 = 0.6931, output 0.6931. Word 2: the old part keeps exp(-1.3863) = 0.25, so 0.1733, and 0.6931 x 2 x 2 = 2.7726 is added. Memory 2.9459, output 2 x 2.9459 = 5.8918.

**Why this example?** It shows fading, writing and reading with three different factors in one line.

### Brute force

Follow the formulas with four loops. It is right, but Python then spends its time on millions of tiny products.

### Optimal

Everything that depends only on the word comes first, for the whole text: steps (n, d), `B` and `C` (n, N). Then walk over the words with one table: the step as a column of shape (d, 1) meets `P` of shape (d, N), and the column step times x meets the row `B`. For the step size use `logaddexp(0, z)`, which is log(exp(0) + exp(z)) without ever making exp(z).

## Writing The Solution

Read the input, call `read_with_gate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d (d + N)) and the extra space is O(n (d + N) + d N).

Common mistake: Typing log(1 + exp(z)). At z = 710 it is infinite, and infinity times a rate of 0 is not a number, so one word ruins all that follow.

**Selective means that the word chooses the step, and the step decides both what fades and what stays.**
