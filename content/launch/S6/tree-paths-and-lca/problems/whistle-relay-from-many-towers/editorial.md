## Problem

**For each asked tower, find the time until all towers have heard its whistle.**

```text
Input                     Output
10                        4 5 5 3
1 2 3 4 -1 -1 -1 5 -1 6
4
1 6 3 2
```

In sample 1 the towers 6 and 3 are the ends of a longest path. Tower 1 is 4 lines from tower 6 and 1 line from tower 3, so its answer is the larger, 4.

## Understand The Problem

- The answer for a tower is its distance to the farthest tower.
- The whistle moves both up and down.
- There can be thousands of questions on one tree.

> **Note:** A longest path need not pass through the top tower.

## Coming Up With The Solution

### Example 1: a line with a side tower

Take the line 1, 2, 3, 4 with tower 5 hanging from tower 2. Search from 1: the last reached is 4. Search from 4: towers 1 and 5 are both 3 lines away, and say 1 is taken. From ends 4 and 1, tower 5 is 3 and 2 lines away, so 3. Tower 2 is 2 and 1 away, so 2.

**Why this example?** The side tower is not an end, yet its farthest tower is one of the two ends.

### Brute force

Spread the whistle anew for every question. With 10^4 towers and 10^4 questions that is 10^8 steps.

### Optimal

Search from any tower and take the last one reached: it is one end of a longest path. Search from it, and the last one reached is the other end. A third search gives distances from the second end. In a tree the farthest tower from any point is always at one of these two ends, so each answer is the larger of two stored numbers.

## Writing The Solution

Read the input, call `hearTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:whistle-relay-from-many-towers-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: using one end only, or assuming the farthest tower is reached through the top.

**Two ends of a longest path answer every farthest-distance question.**
