## Problem

**Train a logistic model on small batches in a given order that starts later in every pass, and report the loss over all plots after each pass.**

```text
Input            Output
1                0.365049482 0.289327739
4 1 2 2 1 1.00   -0.192186686 1.331987917
2 0 3 1
1.000 1
-1.000 0
2.000 1
0.000 0
```

Four steps are done, two in each pass. After the second one the loss over all four plots is 0.365049, after the fourth 0.289328, and the model ends with base -0.192187 and weight 1.331988.

## Understand The Problem

- The shift moves the start of a pass, so the batches hold other plots in every pass.
- A short batch is averaged over its own plots.
- The loss is taken over all plots, not over the last batch.

> **Note:** The loss may go up in one step, because a batch pulls only for its own plots. Over whole passes it falls when the rate is not too large.

## Coming Up With The Solution

### Example 1: three plots, batches of two

The order is 0, 1, 2 and the shift is 1. Pass 0 has the batches 0, 1 and 2. Pass 1 starts at place 1: the batches are 1, 2 and 0. Pass 2 starts at place 2: 2, 0 and 1. With pass 3 the first order is back.

**Why this example?** Each plot is the lonely one once, so no plot always has a batch for itself.

### Brute force

Plain loops over plots and clues give the same numbers. At the limits that is 24 million multiplications for the steps and as many for the losses, far too slow in plain Python.

### Optimal

Turn the order with `np.roll` by minus `e * shift % n`. Walk over it in jumps of `batch` and take the rows of the slice. One product gives all scores of the batch, the misses are chances minus results, and one more product gives the pulls on all weights. Divide by `len(rows)`. After the pass one product over all rows gives the loss.

## Writing The Solution

Read the input, call `train`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d passes) and the extra space is O(n + batch d).

Common mistake: Dividing by `batch` for the last slice too. With 5 plots and batches of 4 the last plot then pulls with a quarter of its strength.

**Chances first, then one step for everything, divided by what the batch really holds.**
