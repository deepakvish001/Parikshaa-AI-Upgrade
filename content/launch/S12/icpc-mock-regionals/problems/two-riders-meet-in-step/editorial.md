## Problem

**For each pair of junctions find the first day on which the two couriers could meet.**

```text
Input   Output
4 4 3   2
1 2     4
2 3     0
3 4
1 3
1 3
1 2
2 2
```

After day 2, junctions 1 and 3 are two roads apart. Junctions 1 and 2 need the odd loop that closes on day 4.

## Understand The Problem

- Both couriers move every minute.
- Roads arrive in input order, one a day.
- Answer 0 when `a = b`, and `-1` when no day works.

> **Note:** A meeting after `k` minutes joins two rides into one walk of `2k` roads. So we need a walk of even length from `a` to `b`.

## Coming Up With The Solution

### Example 1: a triangle that comes late

Days: 1-2, 3-4, 4-5, 5-3, 2-3. The pair 1, 2 is one road apart. The part 3, 4, 5 has an odd loop from day 4, but it joins 1 and 2 only on day 5. So the answer is 5.

**Why this example?** The odd loop was there before it could be used.

### Brute force

For each question add roads day by day and search states (junction, parity). This is about `10^14` steps.

### Optimal

Even walks exist when `a` and `b` are connected and either have the same colour or their part has an odd loop. Join groups by size, without path compression, so every path is short. A link stores its day and whether the colour flips; a root stores the day its group first became odd. For a question, climb the node with the earlier link until the two meet. The last day used is the joining day, and the flips give the colours. If colours differ, climb until a node has an odd day; the answer is the later of that day and the day you reached that node.

## Writing The Solution

Read the input, call `meetingDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-riders-meet-in-step-run]]

The time complexity is O((m + q) · log n) and the extra space is O(n).

Common mistake: reading the odd day of the final root. A smaller group may have been odd long before.

**A union-find without compression remembers history.**
