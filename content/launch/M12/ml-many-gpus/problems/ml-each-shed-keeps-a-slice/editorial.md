## Problem

**Train for some steps while every shed keeps the Adam notes of its own slice, and report the weights, the gradient lengths and the load of each shed.**

```text
Input                       Output
1                           0.900000 0.000000 -1.000000
1 2 3                       3.000000
0.1 0.9 0.99 0.00000001 1   4 4
1 0 -1                      2 4
3 0 4
3 0 -4
```

The mean gradient 3, 0, 0 has length 3 and is scaled to length 1; Adam's first step then moves the first weight by the learning rate, 0.1.

## Understand The Problem

- The result is the same as training with all notes in one place.
- The lengths are taken after the mean and before the scaling.
- An empty slice keeps nothing but still sends its gradient and one number.

> **Note:** On its first step Adam moves by about the learning rate, whatever the scale. A wrong clipping factor shows only from the second step on, when large and small gradients mix.

## Coming Up With The Solution

### Example 1: two sheds, one weight each

The means are 6 in shed 0 and 8 in shed 1, and the limit is 5. The sheds share 36 and 64, so the length is 10 and the factor 0.5: the slices become 3 and 4. With its own length each shed would have made 5 and 5.

**Why this example?** It shows that scaling alone turns the step in another direction.

### Brute force

Keep all of `w`, `m` and `v` in one list and loop over every number. It gives the same weights, but each shed would hold 2N notes and not 2N/P.

### Optimal

Cut the positions into slices. Each shed takes the mean of its slice over the sheds. The sums of squares add up to the squared length, so one shared factor is enough. Adam works on each number alone, so slices need nothing more from each other until the new weights are shared.

## Writing The Solution

Read the input, call `train_in_slices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(K * P * N) and the extra space is O(N / P) of notes in each shed.

Common mistake: Clipping each slice, or each shed's gradient, by its own length.

**What works number by number can be cut; what looks at the whole needs one shared number.**
