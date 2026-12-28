## Problem

**Find the gradient for `U` when no slope may cross a chunk border, and say how far it is from the true one.**

```text
Input       Output
1           3.918662
1 3 1 1 1   0.098247
1 0 0
0 0 1
1
1
0
1
```

The slope that chunks of one step throw away, -0.131908, is bigger than the true gradient itself, so the cut one even has the wrong sign.

## Understand The Problem

- The forward pass and the loss do not depend on `k`.
- Borders are counted from the first step; the last chunk may be short.
- For `k` at least `T` the gap is 0.

> **Note:** Real training also updates the weights after each chunk. Here they stay fixed, so that the two gradients can be compared.

## Coming Up With The Solution

### Example 1: three steps, k = 2

The borders give the chunks {1, 2} and {3}. The mistake of step 2 reaches step 1. The mistake of step 3 stays at step 3, where it still meets the state h2 as a fixed number. The full gradient has two more paths: from 3 to 2 and from 3 to 1.

**Why this example?** The lost paths are easy to list here, and step 3 shows that the border step itself still counts.

### Brute force

Nudge each entry of `U` and run every chunk again: 4,096 runs for 64 state numbers.

### Optimal

Go forward once and keep the states. Going back, carry the slope from the next step and set it to zero at the last step of each chunk, before that step's own mistake is added. At each step the slope inside the tanh meets the previous state and is added for `U`. The same walk with one chunk of `T` steps gives the full gradient. Then compare the sizes.

## Writing The Solution

Read the input, call `cut_blame`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N T H (D + H)) and the extra space is O(N T H).

Common mistake: Setting the state to zero at a border along with the slope. The network then forgets while it runs, and the loss is a different one.

**Cut the blame, never the memory.**
