## Problem

**Train a wide layer made of copies and say how many different neurons it has at the end, with the first and the last loss.**

```text
Input          Output
1              1 1.00000000 0.28931795
1 1 2 0.50 1
1.00 1.00
1.00 0.00
1.00 0.00
```

The two neurons start alike and both move from w = 0 to w = 0.5. So there is still one neuron in two copies, and the loss falls from 1 to about 0.2893.

## Understand The Problem

- Both gradients use the old weights and the old errors.
- The output divides by the full number of neurons `H`.
- Twins need the same outgoing weight too, not only the same incoming ones.

> **Note:** Random starting weights are there for this reason alone. Their spread sets the volume, and their differences let the neurons part.

## Coming Up With The Solution

### Example 1: two twins and one row

Two neurons with a = 1 and w = 0, one row x = 1, y = 3. Both give tanh(0) = 0, so the error is -3. Each gets the slope 0 for a and 2 / 2 · (-3) · 1 · 1 · 1 = -3 for w. With rate 0.2 both go to w = 0.6. They are still twins.

**Why this example?** Every number in the two gradients is the same, so nothing can tell the neurons apart.

### Brute force

Train all 20,000 neurons. With 50 rows and 3,000 steps that is 3 billion calls of tanh.

### Optimal

Group equal neurons at the start and keep the size of each group. Train one neuron from each group. In the output it counts as often as its group is large; its own step stays as it was. The number of groups never changes.

## Writing The Solution

Read the input, call `train_twins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H log H + steps · N · K · D) for K different neurons and the extra space is O(N · K + H · D).

Common mistake: Training one of each group and forgetting the sizes. The output is then wrong from the first step.

**Same start, same push, same end.**
