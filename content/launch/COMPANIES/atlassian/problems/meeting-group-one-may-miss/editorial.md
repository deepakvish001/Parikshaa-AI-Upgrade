## Problem

**For each request, find the deepest group that contains all invited people except at most one.**

```text
Input         Output
7 1           2
1 1 2 2 3 3
4 4 5 4 7
```

Groups 4 and 5 lie inside group 2, and group 7 does not. Leaving out the person of group 7 gives group 2, while every other choice gives group 1.

## Understand The Problem

- A request is a list of own groups, and repeats are different people.
- A group contains everyone below it.
- With `k = 2`, any group that holds one of them works, so the deeper own group wins.

> **Note:** If you know who stays outside, the answer is the ordinary common ancestor of the rest.

## Coming Up With The Solution

### Example 1: one visitor from another wing

Take group 3 inside 2 inside 1, and group 4 directly inside 1, with people in 3, 3 and 4. Without the person of 4 the answer is 3. Without either person of 3 it is 1. So we print 3.

**Why this example?** One person is far away, and a plain common ancestor of all three would give the whole office.

### Brute force

Leave out each person, then intersect the chains of all others. One request with a huge `k` costs `k²` chain work, far too slow.

### Optimal

Let `before` be the common ancestor of the people before position `i`, and `after[i+1]` of those behind it. Joining the two gives the answer for leaving out person `i`, in one common ancestor call. Keep the deepest result, and on equal depth the smaller number. For the common ancestor itself, climbing one parent at a time is too slow on a long chain; heavy paths or jumping tables make each call logarithmic.

## Writing The Solution

Read the input, call `homeGroups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:meeting-group-one-may-miss-run]]

The time complexity is O(n + S log n), S is the sum of all k and the extra space is O(n).

Common mistake: Leaving out the person with the shallowest group. The outsider can just as well be very deep in another branch.

**When one item may be dropped, prefix and suffix results let you try every drop cheaply.**
