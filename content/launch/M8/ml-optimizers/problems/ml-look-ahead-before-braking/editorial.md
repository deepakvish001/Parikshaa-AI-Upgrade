## Problem

**Find why a training loop with a push is right for one step only, and repair it.**

```text
Input     Output
1         0.5000000
1 1 2
0.5 0.5
4
0
1
```

After step 1 the weight is 2 and the push is -2. The faded push -1 leads to the spot 1, whose slope 1 gives the push -1.5 and the weight 0.5. The broken program takes 4 - 1 = 3 as the spot.

## Understand The Problem

- The push starts at zero, so in step 1 the spot is the starting weight.
- The slope is divided by the number of rows `n`, not by the number of weights.
- Only the final weights are returned.

> **Note:** A loss that falls does not prove a training loop right. A small case worked out by hand does.

## Coming Up With The Solution

### Example 1: a push of zero

Take slope = place, rate 0.5, `mu = 0`, start 8. Right: 8, 4, 2. The program: step 1 gives 4, but its next spot is still 8, so step 2 moves by -4 again and lands on 0.

**Why this example?** With no push the spot must be the weight itself, so any other value shows the fault alone.

### Brute force

Follow the rule with loops over rows and weights. With 100,000 entries and 1,000 steps that is 200 million multiplications, too slow in plain Python.

### Optimal

Read the loop and mark each `w` as old or new. The line for the next spot reads `w` before it moves, so every slope is measured one move too late. Move the weights first, then build the spot from them. The two matrix products do the heavy sums.

## Writing The Solution

Read the input, call `train`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps · n · d) and the extra space is O(n + d).

Common mistake: Setting the spot to `w`. That is right for `mu = 0`, but then the slope no longer looks ahead.

**In a loop, ask of every variable whether it is from before or after this step.**
