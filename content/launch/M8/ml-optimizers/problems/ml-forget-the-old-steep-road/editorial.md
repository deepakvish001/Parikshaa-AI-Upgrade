## Problem

**Run the steps with a fading average of squares and find from which step on each rate stays near its calm value.**

```text
Input                    Output
1                        -0.52006865 -0.12251443 -0.73980691
7 3 0.1 0.5 0.1 2 0.45   7 3 0
0.0 0.0 0.0
1.0 2.0 1.0
1.0 -2.0 1.0
8.0 2.0 1.0
1.0 -2.0 1.0
1.0 2.0 1.0
1.0 -2.0 1.0
1.0 2.0 9.0
```

Weight 1 is hit by an 8 at step 3 and its rate is back over 0.45 of the calm rate at step 7. Weight 3 meets its 9 in the last step, so it has no time to recover.

## Understand The Problem

- Steps are counted from 1, and `calm` is a step too.
- Up means at least `share` times the calm rate, at every step until the end.
- `0` stands for a rate that is still low at step `T`.

> **Note:** The average starts at 0, so the very first rates are larger than they should be. This problem leaves them so.

## Coming Up With The Solution

### Example 1: one hit between calm steps

`keep` 0.5, gradients 2, 2, 10, 2, 2. The average goes 2, 3, 51.5, 27.75, 15.875. With `eps` tiny, the rate at step 5 is the root of 3 / 15.875, that is 0.43 of the rate at step 2.

**Why this example?** The square of 10 halves with each step, and you can watch the rate climb behind it.

### Brute force

Store all rates and test each step as a start. That is quadratic in the number of steps.

### Optimal

Carry the average for all weights as one array. When step `calm` is done, keep `share` times its rates as the goal. After that, whenever a rate is under the goal, write this step down as the last low step. The answer is one step later, or 0 if the last low step is `T`.

## Writing The Solution

Read the input, call `fading_rates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T * d) and the extra space is O(d).

Common mistake: Returning the first step that is up. With a second steep stretch the rate falls again, and right after `calm` it may be up before any dip has come.

**A memory that fades slows down for a steep road and speeds up again after it.**
