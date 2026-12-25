## Problem

**Find the first whole second by which there have been at least k meetings between riders of different speeds.**

```text
Input    Output
3 10 3   8
0 5 8
3 1 1
```

The fast rider laps the two slow ones; the beeps come at seconds 2.5, 4 and 7.5, so the third is heard by second 8.

## Understand The Problem

- All riders go the same way round; only the difference of speeds matters for a meeting.
- Each pair and each passing counts as one beep.
- The answer is rounded up to a whole second.

> **Note:** There can be around 10^9 beeps, so they cannot be produced one by one.

## Coming Up With The Solution

### Example 1: two riders on a short track

Take a track of length 10, rider A at 7 with speed 3 and rider B at 2 with speed 1, and `T = 8`. Unrolled, A is at 31 and B at 10. Write 31 = 3·10 + 1 and 10 = 1·10 + 0. The lap difference is 2. A's place 1 is not behind B's place 0, so nothing is subtracted. B started behind A, not ahead, so nothing is added either. The pair has 2 beeps: at seconds 2.5 and 7.5.

**Why this example?** It shows that the laps alone nearly count the meetings, and where the two corrections are checked.

### Brute force

Make the meeting moments of every pair and sort them. There are 2 · 10^8 pairs and up to 10^9 beeps.

### Optimal

The beep count never falls as T grows, so binary search T up to about k·L. Subtract the smallest speed from everyone; meetings do not change. Sort by speed. For a pair, i slower than j, the count is the number of multiples of L passed by their gap, which equals `q_j - q_i`, minus 1 if `r_j < r_i`, plus 1 if `x_j < x_i`, where `x + vT = qL + r`. The last term does not depend on T. Sum the first with a running total, and the second with a Fenwick tree over r.

## Writing The Solution

Read the input, call `kthBeep`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:the-pager-on-the-kth-meeting-run]]

The time complexity is O(n log n · log(k · L)) and the extra space is O(n + L).

Common mistake: Forgetting that a rider who starts behind the faster one gives an extra first meeting.

**Meetings on a circle are multiples of L crossed by a gap on a line, and can be counted in bulk.**
