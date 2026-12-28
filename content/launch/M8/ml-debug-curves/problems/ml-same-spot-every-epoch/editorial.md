## Problem

**Repair a tool that finds the batch whose loss is steadily above the trend.**

```text
Input             Output
1                 2 6 6 2.00000000
8 7 3 1
4 4 7 4 4 7 4 4
```

With three slots both spikes fall into slot 2. With two slots they fall into different ones, and their medians cancel.

## Understand The Problem

- An epoch has as many slots as batches, and the short last batch is one of them.
- The trend is a mean over the steps that really exist around a step.
- The median asks for a slot that is high in most epochs, not once.

> **Note:** If the data were shuffled anew each epoch, a slot would hold other recordings every time and this fold would mean nothing.

## Coming Up With The Solution

### Example 1: a small set of five recordings

Five recordings, 2 at a time: slots 0, 1, 2. Losses 2, 2, 5, 2, 2, 5 with w = 1. The trend at step 2 is 3 and at step 5 it is 3.5. Slot 2 has excesses 2 and 1.5: score 1.75.

**Why this example?** The last step has only one neighbour, so its trend is a mean of two losses.

### Brute force

Add up every window from the start. With 50,000 steps and a window of 1001 that is 50 million additions in plain Python.

### Optimal

Two faults. The slot count was rounded down, so every epoch the fold slipped by one step; round up. And `np.convolve` with mode `same` puts zeros beyond both ends but still divides by the full width, so the end steps seemed high. Take each sum from a running sum and divide by the number of losses inside.

## Writing The Solution

Read the input, call `steady_spot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T log T) and the extra space is O(T).

Common mistake: Testing only with sizes that divide evenly and long logs. Both faults hide there.

**Fold by the true period, and never let missing steps count as zeros.**
