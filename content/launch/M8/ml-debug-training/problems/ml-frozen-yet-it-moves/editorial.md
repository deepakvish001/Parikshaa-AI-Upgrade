## Problem

**Repair a training step so that frozen layers keep both weight and velocity while all free layers learn with their exact slopes.**

```text
Input             Output
1                 0.00640000
1 2 2 0.1 0.5 0   0.60000000
1 1 1             1.80000000
1 1               0.11011779
1                 0.37120000
2                 1.80000000
1 0 0
1 0 1
```

In phase 2 the second layer is frozen at 1.8. The program as found moves it to 1.7, pushed by the velocity from phase 1.

## Understand The Problem

- Phases share one set of velocities; nothing is reset between them.
- A frozen layer still takes part in the guess and in the slopes of the layers below.

> **Note:** Real optimizers do this too: a parameter with a zero gradient is still stepped, one that is left out is not.

## Coming Up With The Solution

### Example 1: one weight on ice

A weight 2 has velocity 1, mu 0.5, decay 0.1 and lr 0.1. With a slope of zero the velocity becomes 0.5 + 0.2 = 0.7 and the weight 1.93. As meant, they stay 1 and 2.

**Why this example?** It shows both hidden pushes in one sum.

### Brute force

For each free weight, follow its effect forward through all layers. That costs one pass for every weight.

### Optimal

Go down the layers once. At each layer work out its slope and hand the signal down to the next one. Only then ask if the layer is frozen: if so, go to the next layer without touching `V[l]` or `W[l]`. Freezing means no step, not a step with slope zero.

## Writing The Solution

Read the input, call `train_step`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps · n · L · width^2) and the extra space is O(n · L · width).

Common mistake: Leaving the loop at the first frozen layer. The layers below it are free and still need their slopes.

**A zero slope is still a step; a frozen layer takes none.**
