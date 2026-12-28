## Problem

**Repair the daily learning loop so that each day's step uses that day's own gradient.**

```text
Input   Output
1       0.268941
2 1 1   0.693147 1.313262
0
1
2 1
1
1 0
```

Day 1 moves the weight from 0 to 1, so day 2 must see the loss 1.313262. The program as found still has weight 0 on day 2, and the loss 0.693147 comes twice.

## Understand The Problem

- The loss of a day is noted before the day's step.
- Each day divides by its own number of trains.
- The scores that make the gradient are those of the loss.

> **Note:** Gradients that come one step late still point roughly downhill, so the loss falls and nobody looks. The same thing happens when many machines train one model without waiting for each other.

## Coming Up With The Solution

### Example 1: two days, one feature

The weight is 0 and the rate 2. Day 1 has x = 1 and label 1: the chance is 0.5, the gradient -0.5, the weight 1. Day 2 has x = 1 and label 0: the chance is 0.731, the gradient 0.731, the weight 1 - 1.462 = -0.462. A late program would end day 2 at 1.

**Why this example?** Opposite days show at once whose gradient was used.

### Brute force

Plain loops over the trains of each day, adding up the slopes and moving the weights when the day ends. The work is the same, without NumPy.

### Optimal

Test the loop on one day: the weights must move. They do not, because the step reads `grad` while it still holds the zeros from the start. The day's gradient is made one line later and waits for the next day. Swap the two lines: gradient first, then the step.

## Writing The Solution

Read the input, call `learn_by_day`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d · all trains) and the extra space is O(k + d).

Common mistake: Adding one more step after the loop. No day is lost then, but every gradient still comes a day late.

**Score, loss, gradient, step: in this order, for each batch.**
