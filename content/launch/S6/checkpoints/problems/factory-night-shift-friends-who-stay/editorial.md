## Problem

**Find on how many evenings someone leaves the list and how many workers remain.**

```text
Input   Output
7 7 2   3 4
1 2
2 3
3 4
4 1
4 5
5 6
6 7
```

Worker 7 leaves on the first evening, which leaves 6 with one friend. Worker 6 leaves next, then 5. The ring of 1, 2, 3 and 4 never breaks.

## Understand The Problem

- Friendship works both ways.
- Everyone who is below k leaves in the same evening.
- A worker who has left no longer counts as a friend on the list.

> **Note:** A count only goes down, so a worker who drops below k will certainly leave.

## Coming Up With The Solution

### Example 1: a line of friends

Take a line 1-2-3-4 with k = 2. The ends, 1 and 4, have one friend and leave on the first evening. Then 2 and 3 have only each other, so both leave on the second evening. The answer is 2 evenings and 0 workers.

**Why this example?** It shows that several workers leave together and that their leaving can push others out.

### Brute force

Every evening, recount the friends of every worker. If only one or two leave each evening, there are about 25000 evenings and each costs 150000 steps.

### Optimal

Store the friend count of each worker. The first group holds all with a count below `k`. For each worker of the group, lower the count of every friend by one. A friend whose count becomes exactly `k - 1` has just fallen below the limit, so add them to the next group. This happens once for each worker, so nobody is added twice. Count one evening for each non-empty group. Those never added remain.

## Writing The Solution

Read the input, call `nightShift`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:factory-night-shift-friends-wh-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: adding a friend again every time the count drops further, or mixing the next evening's leavers into the current one.

**To peel a graph in rounds, watch for the moment a count crosses the limit.**
