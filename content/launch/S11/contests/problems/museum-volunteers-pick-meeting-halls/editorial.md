## Problem

**For each group of halls, find the smallest total walking distance and how many halls achieve it.**

```text
Input         Output
7 2           4 5
1 1 2 2 3 3   8 3
2 4 6
4 4 5 6 7
```

In the first shift the two volunteers are 4 passages apart. Any hall between them costs 4, so there are 5 such halls.

## Understand The Problem

- The meeting hall may be empty of volunteers.
- Groups are independent, and their sizes add to at most 6·10^4.
- The answer has two numbers per shift.

> **Note:** Stepping across a passage brings the s volunteers on one side one step closer and the other k − s one step farther.

## Coming Up With The Solution

### Example 1: three volunteers on a path

Take a path 1-2-3-4-5 with volunteers in 1, 4 and 5. In hall 4 the walk is 3 + 0 + 1 = 4. Halls 3 and 5 give 5. So the answer is 4 with 1 hall. Without the volunteer in 5, all of halls 1 to 4 would give 3.

**Why this example?** An odd group has one best hall, an even group can have a long path of them.

### Brute force

Searching the whole museum from every volunteer costs n times the number of volunteers, about 5·10^9 steps.

### Optimal

A passage with s volunteers on one side contributes min(s, k−s) to the best total. If 2s = k, both of its ends are equally good, and all such passages form one path. So the count is 1 plus the number of them. Passages between a hall of the group and a common ancestor all have the same s. So build the virtual tree: sort the halls by entry order, add the lowest common ancestors of neighbours, and handle each edge with its length at once.

## Writing The Solution

Read the input, call `meetingHalls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:museum-volunteers-pick-meeting-run]]

The time complexity is O((n + K) + K log K), K is the sum of k and the extra space is O(n).

Common mistake: meeting at the lowest common ancestor, or counting only one best hall.

**Count each side of every edge, and use only the edges between the chosen nodes.**
