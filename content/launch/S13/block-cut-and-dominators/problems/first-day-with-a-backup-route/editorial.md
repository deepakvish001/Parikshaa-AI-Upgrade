## Problem

**For each pair, find the first day on which it has two routes with no common station between the ends.**

```text
Input   Output
5 6 3   3
1 2     6
2 3     6
3 1
3 4
4 5
5 2
1 2
3 5
1 4
```

Day 3 closes the loop 1, 2, 3, so the first answer is 3. Day 6 closes the loop 2, 3, 4, 5, which shares the track 2-3 with the first loop. From then on every pair has a backup route.

## Understand The Problem

- Two routes may not share a station in the middle, and this is stricter than sharing no track.
- A direct track can be one of the two routes.
- Tracks are never closed, so a backup route stays forever.

> **Note:** Two loops that share one track make one group. Two loops that share only one station stay apart.

## Coming Up With The Solution

### Example 1: two loops with one common station

Take the loops 1, 2, 3 and 3, 4, 5. Stations 1 and 5 have four routes, and all of them pass station 3. So the answer for 1 and 5 is -1 until a track such as 2-4 opens.

**Why this example?** No single track separates 1 and 5 here, but station 3 does.

### Brute force

Test every question after every day by closing stations. With 45000 days and 20000 questions this never ends.

### Optimal

The tracks that join separate parts form a forest. Any other track closes a loop with its forest path, and all groups of tracks on that path become one. A group is a connected piece, so jump from its top to the next group. Every jump but the first ends in a merge, so there are few. A pair asks when the first and the last track of its path got into one group.

## Writing The Solution

Read the input, call `firstBackupDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-day-with-a-backup-route-run]]

The time complexity is O((n + m + q) log n) and the extra space is O(n + m + q).

Common mistake: grouping stations instead of tracks. One station can belong to many groups.

**Biconnected groups are groups of edges, and a new edge ties the whole tree path.**
