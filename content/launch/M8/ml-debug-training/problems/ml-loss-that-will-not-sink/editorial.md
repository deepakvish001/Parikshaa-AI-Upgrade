## Problem

**Repair the training of a small classifier whose loss gets stuck far above 0.**

```text
Input       Output
1           0.693147 0.313262
1 1 2 2 1   0.768941 -0.768941
1 0
0 0
```

After one step the scores are 0.5 and -0.5, 1 apart, so the loss must be 0.313262. The program as found reports 0.578, because it squeezes the scores before the loss sees them.

## Understand The Problem

- A loss is noted before the step made from it.
- `cross_entropy` does the softmax inside, in a safe way for large scores.
- Its gradient belongs to whatever matrix it was given.

> **Note:** The training still goes downhill, so nothing looks broken. The two signs are a floor that depends only on the number of kinds, and tiny gradients for a model that is sure and wrong.

## Coming Up With The Solution

### Example 1: scores 20 and 0

Kind 0 is right. The chances are 1 and almost 0, so the loss should be almost 0. Put the chances 1 and 0 through softmax again: e / (e + 1) = 0.731, and the loss is 0.313. Scores 2000 and 0 give the same 0.313.

**Why this example?** A bigger lead should give a smaller loss, and here it cannot.

### Brute force

Plain loops over steps, photos, kinds and features. With 5,000 photos, 8 features, 10 kinds and 100 steps that is over 40 million steps, slow in Python.

### Optimal

Check what each function expects. `cross_entropy` wants scores, so give it `Z`. Its gradient $p - \text{target}$, divided by $n$, is then the gradient for `Z`. The line that went back through the outer softmax must go as well, and `X.T @ G` gives the gradient of `W`.

## Writing The Solution

Read the input, call `train`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps · n · d · C) and the extra space is O(n · C).

Common mistake: Repairing the loss and keeping the extra line of the gradient. The losses start right and then fall too slowly.

**One softmax, and the loss already has it.**
