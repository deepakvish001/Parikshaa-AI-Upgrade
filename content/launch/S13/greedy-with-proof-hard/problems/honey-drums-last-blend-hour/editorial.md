## Problem

**After every change of the plan, find the earliest hour by which all drums can become one.**

```text
Input   Output
3 6     2
1 2     3
1 2     3
1 2     4
1 0     3
2 2     5
1 4
```

Take the fourth change with `k = 3`. Three drums of hour 2 weigh 9 each and the drum of hour 0 weighs 1. The sum is 28, more than 27, so hour 3 is not enough and the answer is 4.

## Understand The Problem

- The blends form a tree. The drums are its leaves and the last drum is its root.
- Tables are free, so only the depth of the tree costs time.
- A single drum needs no blend.

> **Note:** A blend may take fewer than `k` drums, and a drum may wait. So unused room is allowed.

## Coming Up With The Solution

### Example 1: two early pairs

Let `k = 3` with ready hours 0, 0, 1, 1. The weights are 1, 1, 3, 3, and the sum is 8, at most 9. So hour 2 is enough: first blend the two drums of hour 0, then all three drums of hour 1.

**Why this example?** Always taking the three earliest drums gives hour 3 here.

### Brute force

Trying every group for every blend grows exponentially with the number of drums.

### Optimal

For a last hour `T`, a drum of hour `a` sits at depth at most `T - a`. By Kraft's inequality such a tree exists exactly when the sum of `k^a` is at most `k^T`. A change adds or takes away one power, so keep the sum in base `k`. Let digits be negative too: after a carry the digit is 0, and it needs `k` more changes to carry again. A lazy heap gives the highest non-zero place. While a top 1 stands right before a negative digit, merge the two. Then the top digit and the sign of the next one decide the answer.

## Writing The Solution

Read the input, call `finishHours`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:honey-drums-last-blend-hour-run]]

The time complexity is O(q log q) and the extra space is O(q + largest hour).

Common mistake: Reading the answer from the top digit alone. In base 3, the digits 1, -2 mean 1, not 3.

**Turn the depth limits into one sum, and the tree is gone.**
