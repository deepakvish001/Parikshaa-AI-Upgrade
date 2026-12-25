## Problem

**For each question, say whether two students are connected by friendships made so far.**

```text
Input   Output
4 5     no
1 1 2   yes
1 3 4
2 1 3
1 2 3
2 1 3
```

After the first two lines there are two circles. Students 1 and 3 are in different ones, so the answer is no. The friendship of 2 and 3 joins the circles, and the next answer is yes.

## Understand The Problem

- A circle is a group connected through chains of friends.
- Friendships are only added, never removed.
- A question sees only the lines above it.

> **Note:** Circles only ever merge. This is exactly what a disjoint set union handles well.

## Coming Up With The Solution

### Example 1: a chain that closes a gap

Take 5 students. Friendships 1-5 and 2-4 make two circles. A question about 5 and 4 gets no. Now 5 and 2 become friends. The leaders of the two circles are joined, so 5 and 4 get yes, although they never became friends directly.

**Why this example?** The two students in the last question are three steps apart, so checking direct friendship is not enough.

### Brute force

Keep a circle label for every student. On each friendship, scan all students and relabel one circle. With 100000 students and 50000 lines this is 5 billion steps.

### Optimal

Every student points to a parent, and a leader points to itself. To find the leader, walk up and make each node skip to its grandparent. To join, find both leaders and hang the smaller circle under the bigger one. Two students are connected exactly when their leaders are the same.

## Writing The Solution

Read the input, call `sameCircle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:same-friend-circle-yet-run]]

The time complexity is O((n + q) · α(n)) and the extra space is O(n).

Common mistake: joining `a` or `b` itself instead of their leaders, which tears a student away from the old circle.

**Join leaders, not members.**
