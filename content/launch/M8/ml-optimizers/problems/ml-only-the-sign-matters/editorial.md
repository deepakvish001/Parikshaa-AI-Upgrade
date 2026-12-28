## Problem

**Run steps in which only the sign of a mix of memory and gradient moves the weights, with a decay beside it.**

```text
Input                 Output
1                     0.64715200 -1.78834400 4.70596000
3 3 0.1 0.5 0.9 0.2   6.06000000 -0.00151000 0.00000000
1.0 -2.0 5.0
40.0 -0.01 0.0
-2.0 -0.03 0.0
30.0 0.02 0.0
```

At step 2 weight 1 has the gradient -2, but its memory is 4, so the mix is 1 and the weight keeps going down. Its last value also holds the pull of the decay.

## Understand The Problem

- `mix` chooses the direction, `hold` updates the memory.
- The sign of 0 is 0, so a weight with no gradient and no memory feels only the decay.
- Both the direction and the decay use values from before the step.

> **Note:** As all steps are equally long, `lr` alone says how far a weight can go in a step. Such a rate is usually set several times smaller than for other optimizers.

## Coming Up With The Solution

### Example 1: one weight and two gradients

`lr` 0.1, `mix` 0.5, `hold` 0.9, `decay` 0, weight 0. Gradient 10: mix 5, weight -0.1, memory 1. Gradient -0.5: mix 0.5 - 0.25 = 0.25, weight -0.2, memory 0.9 - 0.05 = 0.85.

**Why this example?** The second gradient points the other way, but the memory of the first is stronger.

### Brute force

One weight at a time in plain Python, with two comparisons for the sign. It is right, and slow for a model with millions of weights.

### Optimal

Only the steps depend on each other, not the weights. So loop over the rows and treat a row as one array: first the direction, then the weights, then the memory. In this order no line reads a value that is already new. `np.sign` gives 0 for 0.

## Writing The Solution

Read the input, call `sign_steps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T * d) and the extra space is O(d).

Common mistake: Updating the memory first. Then the present gradient is counted in the memory and again in the mix, and near a change of direction the sign comes out wrong.

**The sign says where, `lr` says how far, and the decay keeps its own account.**
