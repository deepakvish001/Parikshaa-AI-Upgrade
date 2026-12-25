## Problem

**Find the fewest moves from locker 0 to the last locker, using steps and same-tag jumps.**

```text
Input         Output
6             3
4 9 6 2 9 3
```

Locker 0 can only step to locker 1. Tag 9 then jumps to locker 4, and one more step ends at locker 5.

## Understand The Problem

- A step goes to a neighbour, a jump goes to any locker with the same tag.
- Every move costs 1.
- The last locker can always be reached by steps.

> **Note:** A tag can sit on almost every locker, so the number of possible jumps can be huge.

## Coming Up With The Solution

### Example 1: stepping back pays off

Take tags `1 2 3 4 5 2 9 8 7`. Walking straight costs 8 moves. Going to locker 1, jumping to locker 5 and stepping to the end costs 1 + 1 + 3 = 5.

**Why this example?** The best path can leave the straight line, so fixed greedy rules fail.

### Brute force

Give each locker a large count and improve it from every move again and again. It tries all pairs of lockers, so with 100000 lockers one round alone is 10 billion checks.

### Optimal

All moves cost 1, so breadth-first search from locker 0 gives the fewest moves. Group lockers by tag first. When a locker is expanded, add its two neighbours and its tag's group, then delete the group. All of the group got the smallest count possible right then, so looking again could never help. Each locker and each list entry is handled once. An interviewer may next ask for the path: remember where each locker was reached from.

## Writing The Solution

Read the input, call `fewestHops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-hostel-array-equal-val-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping the lists. When all tags are equal, each locker walks all others and the run becomes quadratic.

**In BFS over groups, open each group only once and then throw it away.**
