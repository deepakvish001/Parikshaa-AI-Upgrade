## Problem

**For each question, find the first minute at which the ranger and the calf are in the same clearing.**

```text
Input           Output
7 4             2
2 3 1 1 4 5 7   1
4 6             2
5 6             -1
1 2
1 7
```

In question 2 the ranger moves 5 to 4, and the calf moves 6 to 5 to 4, so minute 1 is the first meeting.

## Understand The Problem

- `to[i]` is the only trail out of clearing `i`, so every walk ends in a loop.
- The calf takes 2 trails a minute, and only the ends of minutes count.
- Different loops can never meet, so the answer is `-1`.

> **Note:** On one loop a meeting always happens, because the calf gains one trail on the ranger every minute.

## Coming Up With The Solution

### Example 1: a loop with a long tail

Take a loop 1, 2 and a tail 5, 4, 3 into clearing 1. The ranger is at 4 (depth 2) and the calf at 5 (depth 3). The only early minute is 3 - 2 = 1: the ranger is at 3 and the calf at 3.

**Why this example?** It shows that a meeting can happen before anyone reaches the loop.

### Brute force

Move both, minute by minute, for up to about 3n minutes. With 40000 questions and 50000 clearings that is billions of steps.

### Optimal

Peel clearings with no incoming trail to find the loops, then give each clearing its depth, its loop and its entry place. While both are outside the loop their depths must be equal, so only `t = db - da` can work; check it with binary lifting. Otherwise take `start = max(da, ceil(db / 2))`, and solve `t ≡ (place_a - da) - (place_b - db)` modulo the loop length.

## Writing The Solution

Read the input, call `firstMeet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:calf-runs-twice-ranger-meet-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: Binary searching on `t`. Meeting is not a yes-then-always property here, because the two move apart again.

**Split the time into before the loop and on the loop.**
