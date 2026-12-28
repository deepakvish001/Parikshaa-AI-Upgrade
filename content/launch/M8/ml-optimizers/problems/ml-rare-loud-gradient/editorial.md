## Problem

**Play two trainers on the same gradients, one whose rate may rise again and one whose rate may not, and measure what each lost.**

```text
Input                            Output
1                                0.26105848 0.14768134 4.30494269 4.30494269
2 3 -1 1 0.5 0 0.25 0.00000001   -1.00000000 -1.00000000 2.82890170 2.82890170
4 1 3 2 0
1 3 1 0 0.5
```

In run 1 the loud gradient 4 comes at step 2. At step 3 the plain walker already takes a longer step again, 0.2566, while the careful one moves only 0.1432.

## Understand The Problem

- The loss of a step uses the point before the move.
- Both walkers share the two averages; only the rate differs.
- The best fixed point is an end of the range, because the sum of losses is a straight line in x.

> **Note:** A rate divided by the size of the gradient makes every step about equally long. A loud gradient then counts as one step, and a few quiet ones outvote it.

## Coming Up With The Solution

### Example 1: three steps by hand

Take b1 = 0, b2 = 0.5, lr = 1, eps near 0. Gradients 4, -1, -1. The averages v are 8, 4.5, 2.75, so the plain rates are 0.354, 0.471, 0.603: rising. The careful rate stays 0.354.

**Why this example?** The plain rate grows exactly while the quiet gradients, which are wrong in total, are in charge.

### Brute force

Play each run alone in Python. With 10,000 runs of 2,000 steps that is twenty million rounds of a slow loop.

### Optimal

The rate falls when v grows, so the smallest rate so far belongs to the largest v so far: one extra array holds it. The range makes each step depend on the last one, so the loop over steps stays. But runs are independent, so each line works on all runs at once: `where` picks the gradient, and the averages, the maximum and both moves are array operations.

## Writing The Solution

Read the input, call `two_walkers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(R T) and the extra space is O(R).

Common mistake: Writing the maximum back into v. The next average then starts from the maximum, fades from there, and both walkers change.

**Keep the largest average beside the fading one, never in its place.**
