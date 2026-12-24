## Problem

**Count the members below a given member, including that member.**

```text
Input   Output
10 2    6 3
2 3
```

With 10 members, member 2 leads 2, then 4 and 5, then 8 to 10, which is 1 + 2 + 3 = 6.

## Understand The Problem

- Numbers follow joining order, so there are no gaps.
- Member `k` has at most two invites, `2k` and `2k + 1`.
- The team includes the member, so it is never smaller than 1.

> **Note:** `n` can be 10^15, so nothing can be stored per member.

## Coming Up With The Solution

### Example 1: a club of 12

Take 12 members and member 3. The first level is just 3. The next is 6 to 7. The next is 12 to 15, but only 12 joined. So the team is 1 + 2 + 1 = 4.

**Why this example?** The last level is only partly filled, which is where most mistakes happen.

### Brute force

Follow both invites from the member and count them. The team of member 1 has n members, so it can take 10^15 steps.

### Optimal

The team members `d` steps below `k` are exactly the numbers from `k * 2^d` to `k * 2^d + 2^d - 1`. Keep `first` and `last` of this block. While `first` is at most `n`, add `min(last, n) - first + 1`, then move down by doubling: `first = 2 * first` and `last = 2 * last + 1`. There are only about 50 levels. In C++ and Java use 64-bit numbers.

## Writing The Solution

Read the input, call `teamSizes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:friends-club-team-size-under-m-run]]

The time complexity is O(q · log n) and the extra space is O(q).

Common mistake: counting whole levels past `n`, or dropping the last level because it is not full.

**A subtree of this shape is a few blocks, one per level.**
