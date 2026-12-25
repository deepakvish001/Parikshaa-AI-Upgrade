## Problem

**Count the crossings whose distance to every informer equals the distance he gave.**

```text
Input   Output
5 2     1 3
1 2
2 3
2 4
4 5
1 2
5 3
```

Tip 1 allows crossings 3 and 4. Tip 2 asks for 3 minutes from crossing 5, which only crossing 3 has.

## Understand The Problem

- `d[i]` is an exact shortest distance, not a limit.
- A tree has one route between two crossings.
- Two tips at one crossing with different `d` can never both hold.

> **Note:** Checking crossings one by one against all tips is far too slow.

## Coming Up With The Solution

### Example 1: a short street with two tips

Take the line 1-2-3 with tips "1 minute from crossing 1" and "1 minute from crossing 3". For crossing 2 both differences are 0. For crossing 1 they are -1 and 1, so the largest is 1 and it fails.

**Why this example?** One difference is too small and the other too large, so both ends must be checked.

### Brute force

Search the tree from every tip and cross out crossings. That is O(n·k), about 10^9 steps.

### Optimal

Put `x` through the question "what is the largest and smallest `dist(x, v) - d`?". All differences are 0 exactly when both are 0. Each tip is a starting value `-d` on its crossing. Collect values from the leaves upward, then push them from the root downward. The minimum may simply be passed down. For the maximum the parent must offer its best branch that does not go through this child, so keep the best two.

## Writing The Solution

Read the input, call `fittingPlaces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:places-that-fit-every-tip-run]]

The time complexity is O(n + k) and the extra space is O(n + k).

Common mistake: handing the parent's maximum back to the child it came from.

**"All equal to zero" is the same as "maximum zero and minimum zero", and both are easy on a tree.**
