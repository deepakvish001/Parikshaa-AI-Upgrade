## Problem

**For each question, find the length of trench shared by the routes from s to a and from s to b.**

```text
Input   Output
6 4     3
1 2 3   4
2 3 4   12
2 4 5   0
1 5 2
5 6 7
1 3 4
3 4 6
6 3 4
5 5 1
```

For the third question the substation is 6. Both routes go 6-5-1-2 and split at joint 2, so they share 7 + 2 + 3 = 12 m.

## Understand The Problem

- The substation changes with every question.
- Lengths are metres of trench.
- If the routes leave `s` in different directions, the answer is 0.

> **Note:** The three routes between `s`, `a` and `b` meet at exactly one joint.

## Coming Up With The Solution

### Example 1: a substation on a side branch

Take a line 1-2-3 with 2 m each and a side cable 2-4 of 5 m. For s = 4, a = 1, b = 3: the routes are 4-2-1 and 4-2-3, both use 4-2, 5 m. Check with the formula: (7 + 7 - 4) / 2 = 5.

**Why this example?** The root is joint 1 but the substation is elsewhere, which shows why rooting at `s` is not needed.

### Brute force

For each question search from `s` and compare the two routes. With 20000 questions on 30000 joints this is hundreds of millions of steps.

### Optimal

Root once at joint 1 and store depth, distance and jumps of 1, 2, 4, ... parents. To get the lowest common joint, lift the deeper one, then jump both while they differ. Then use `d(x,y)` three times and halve.

## Writing The Solution

Read the input, call `sharedTrench`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shared-trench-from-any-substat-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: using the common joint seen from joint 1 as if it were seen from `s`.

**With three points in a tree, pairwise distances give each arm of the meeting point.**
