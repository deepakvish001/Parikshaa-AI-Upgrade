## Problem

**Choose one of two start times for every candidate so that no two announcements overlap.**

```text
Input    Output
3        YES
1 10 5   121
3 20 4
12 1 3
```

With starts 1, 20 and 12 the three announcements are [1, 6), [20, 24) and [12, 15).

## Understand The Problem

- An announcement may begin at the minute another ends.
- The two times of one candidate never clash with each other, since only one is used.
- Any correct plan is fine.

> **Note:** There can be 800 million clashing pairs, so they cannot be listed.

## Coming Up With The Solution

### Example 1: a forced chain

Let A take 0 or 4, B take 0 or 8 and C take 4 or 12, all lasting 4. If B takes 0, then A must take 4, so C must take 12. No overlap remains: [4, 8), [0, 4), [12, 16).

**Why this example?** It shows how one choice forces the next, which is what the implications record.

### Brute force

Try all 2^n choices and check each. Only tiny n is possible.

### Optimal

Make a literal for each of the 2n intervals; the opposite of one is the candidate's other interval. Interval x clashes with every interval whose start lies in [start x, end x); the other direction of a clash comes from reversing the edge. Over the sorted starts build a segment tree where a helper literal means "nothing below is chosen": it implies the same for both children, and at a leaf the opposite of that interval. Point x to the O(log n) nodes of its range, skipping its own two places. Add the reverse of every edge, find strongly connected components, and fail only if some interval and its opposite share one.

## Writing The Solution

Read the input, call `planAnnouncements`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-time-choices-one-loudspeak-run]]

The time complexity is O(n log n) and the extra space is O(n log n).

Common mistake: Adding the edges in one direction only.

**When one choice forbids a whole range, let helper variables stand for the range.**
