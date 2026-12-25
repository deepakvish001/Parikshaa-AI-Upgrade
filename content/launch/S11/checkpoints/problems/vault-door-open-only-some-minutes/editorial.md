## Problem

**For each question, say whether some walk from room 1 to room t has a length that leaves r after division by p.**

```text
Input   Output
3 3 3   101
1 2
2 3
3 1
2 6 4
2 6 2
3 2 1
```

There is a single ring of 3 rooms, so the minutes in a room repeat every 3. That decides each question.

## Understand The Problem

- The walk may be very long and may repeat loops.
- She cannot stay in a room, so only walk lengths count.
- The same building serves all questions.

> **Note:** Because every room reaches every other, loops can be added to a walk from anywhere.

## Coming Up With The Solution

### Example 1: two loops of different sizes

Take rooms with one loop of 4 minutes and one of 6 through room 1. Their sums are all large even numbers. So room 1 can be reached at every large even minute and at no odd one, and p = 4, r = 2 is possible while p = 2, r = 1 is not.

**Why this example?** The smallest loop is 4, but the step that matters is their gcd 2.

### Brute force

Search over pairs of room and minute modulo p. It is exact, but p can be 10^9, so even one question is too much.

### Optimal

Let g be the gcd of all loop lengths. Every walk from 1 to t has the same length modulo g, the BFS depth of t, and loops give every large length of that kind. To get g, look at each passage u to v and take the gcd of depth[u] + 1 - depth[v]. It remains to ask whether some x equals depth[t] modulo g and r modulo p. By the Chinese remainder theorem this holds exactly when both agree modulo gcd(g, p).

## Writing The Solution

Read the input, call `canArrive`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:vault-door-open-only-some-minu-run]]

The time complexity is O(n + m + q log n) and the extra space is O(n + m).

Common mistake: using g alone and forgetting that p may share only a part of it.

**In a strongly connected graph the walk lengths are decided by one number, the period.**
