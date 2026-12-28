## Problem

**Find the loss of a two-layer network and its slope by every weight and bias.**

```text
Input         Output
1             0.693147
1 1 2 1 1 1   1.000000 -3.000000
2             -1.000000
0             0.000000
0 0           0.000000
0             0.500000
1
-3
0
```

With all hidden values 0 the output is 0, the chance is one half and the answer is 0, so the slope by S is 0.5; the shared bias collects 0.5 and -1.5.

## Understand The Problem

- The loss is a mean over rows only, so 1/n appears once and k never.
- A gradient has the shape of its array; for a shared bias that is `(1,)`.
- Large entries of S break exp, though the loss itself stays moderate.

> **Note:** The slope of tanh is 1 minus its value squared, so H is all you need to keep from it.

## Coming Up With The Solution

### Example 1: one row, two hidden units, one output

Let H = (0, 0.6), the slope by S be -0.4 and the output weights be 2 and 5. By H the slopes are -0.8 and -2. By Z they are -0.8 · 1 = -0.8 and -2 · 0.64 = -1.28. A shared first bias gets -2.08.

**Why this example?** It shows the tanh slope and the adding up for a shared bias in one line.

### Brute force

Change one parameter and carry the change through the whole network. With thousands of parameters that is thousands of passes.

### Optimal

Go forward once and keep H and S. The slope by S is chance minus answer, over n. The slope by `W2` is H transposed times it. Send it back through `W2` transposed and multiply by the tanh slope: that is the slope by Z. The slope by `W1` is X transposed times that. Each bias sums over all places where it was added. Compute the loss with a safe log of 1 + exp.

## Writing The Solution

Read the input, call `net_slopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n·m·(d + k)) and the extra space is O(n·(m + k)).

Common mistake: Averaging over the columns for a shared bias. The bias moves all of them at once, so their slopes add.

**Values go forward once, slopes come back once, and what was spread out is summed up.**
