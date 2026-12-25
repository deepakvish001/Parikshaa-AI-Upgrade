## Problem

**Count the ways to climb to step n without landing on a broken step.**

```text
Input   Output
6 1     8
3
```

Step 3 is broken, so its cell is 0. The cells of steps 1 to 6 are 1, 2, 0, 3, 5 and 8.

## Understand The Problem

- A move goes up 1, 2 or 3 steps.
- A broken step can be jumped over but not used.
- The answer can be 0.

> **Note:** A broken step is not a special case in the formula. It is only a cell that stays at zero.

## Coming Up With The Solution

### Example 1: five steps, step 2 broken

The ground has 1 way. Step 1 gets 1. Step 2 is broken, so 0. Step 3 gets 0 + 1 + 1 = 2. Step 4 gets 2 + 0 + 1 = 3. Step 5 gets 3 + 2 + 0 = 5.

**Why this example?** The zero is carried into later sums and needs no extra care.

### Brute force

Try all three jumps from every step and count the paths that reach the stage. The number of paths grows very fast, so 100000 steps are far beyond reach.

### Optimal

The last move into step i came from step i - 1, i - 2 or i - 3. These groups of paths are all different, so add their counts. Set the ground to 1. Put 0 on broken steps. Fill from the bottom to the top and take the modulo at each step.

## Writing The Solution

Read the input, call `stageWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fair-stage-broken-steps-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: giving a broken step the value of the step below. Then paths that stop on it are still counted.

**An obstacle in a counting table is just a zero.**
