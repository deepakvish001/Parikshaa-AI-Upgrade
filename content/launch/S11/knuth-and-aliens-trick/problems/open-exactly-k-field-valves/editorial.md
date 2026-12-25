## Problem

**Open exactly k pipes of a tree, respecting every field's limit, with the largest total gain.**

```text
Input     Output
4 2       18
1 1 1 1
1 9
2 10
3 9
```

In the line of four fields the middle pipe is the largest, but it touches both others. The two end pipes together give 18.

## Understand The Problem

- `c[v]` counts all open pipes at field `v`, the one to its parent too.
- Exactly `k` pipes means some opened pipes may lower the total.
- Print `-1` when even the largest possible number of open pipes is below `k`.

> **Note:** First find the largest possible count: run the same tree DP with every gain equal to 1.

## Coming Up With The Solution

### Example 1: a line of four fields with a heavy middle pipe

Take gains 1, 100, 1 and one place per box. With one pipe the best is 100. With two pipes the middle one must close and the total is 2. The extra gain of the second pipe is -98.

**Why this example?** It shows that the fee can be negative.

### Brute force

Try every set of k pipes. With 30000 pipes this is hopeless, and a tree table that also counts pipes is about n times k.

### Optimal

The best gain for exactly k pipes is concave in k, because this is choosing edges with a limit at every node of a tree. Charge a fee per open pipe. For each field, every child first takes its best value without the pipe. Opening the pipe improves it by the child's value with one place less, plus the pipe's gain minus the fee, minus the old value. Take the largest positive improvements, at most `c[v]`, and `c[v] - 1` if the parent pipe is open. Binary search the fee; the drop in value from fee to fee + 1 is the pipe count.

## Writing The Solution

Read the input, call `bestFlow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:open-exactly-k-field-valves-run]]

The time complexity is O(n log n log S), S is the largest total gain and the extra space is O(n).

Common mistake: searching only positive fees, or forgetting that the parent pipe uses a place.

**An exact count on a concave answer becomes a fee, even on a tree.**
