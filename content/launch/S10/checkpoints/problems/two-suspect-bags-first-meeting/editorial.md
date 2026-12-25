## Problem

**For two timed routes in a tree, find the first moment and place where the bags are together.**

```text
Input         Output
5 3           3 2 3
1 2           -1
2 3           2 2 2
3 4
2 5
1 4 0 4 1 0
1 4 2 5 3 0
1 3 0 5 3 0
```

In pair 1 the shared stretch is the whole route from 1 to 4. The bags enter it from the two ends at second 0, so they cross after 1.5 seconds, inside belt 2-3.

## Understand The Problem

- Twice the moment is printed, so every answer is an integer.
- A bag is gone after its last junction.
- Passing inside a belt is a meeting too.

> **Note:** In a tree, the part two routes share is one unbroken path or nothing.

## Coming Up With The Solution

### Example 1: opposite bags with a late start

Take a chain 1 to 6. One bag goes from 1 to 6 from second 0, the other from 6 to 1 from second 2. The first is at junction 1 at second 0, the other would be there at second 7. The average is 3.5, so they cross between junctions 4 and 5.

**Why this example?** A late start moves the crossing point away from the middle.

### Brute force

Riding both routes step by step costs up to n for every pair, 300 million steps in all.

### Optimal

Project c and d onto the route from a to b: each projection is the deepest of three lowest common ancestors. If both give one junction, check that it lies on the second route. Order the ends p and q as the first bag meets them, and compute each bag's time at p from distances. Same direction: the gap never changes, so they must arrive together. Opposite: the gap closes by 2 each second, so the meeting is at the average time, valid only if it falls between p and q. Binary lifting finds the junction.

## Writing The Solution

Read the input, call `firstMeetings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-suspect-bags-first-meeting-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: forgetting that both bags must still be on the shared part.

**Cut both routes to what they share first, then the timing is one line of arithmetic.**
