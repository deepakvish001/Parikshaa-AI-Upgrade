## Problem

**Find the first meeting, in start order, that shares time with an earlier one, and name both.**

```text
Input   Output
6       5 6
30 45
10 20
70 90
20 30
50 60
55 65
```

The order is meetings 2, 4, 1, 5, 6, 3. The first three neighbour pairs only touch or leave a gap. Meeting 6 begins at 55 while meeting 5 runs till 60.

## Understand The Problem

- Two meetings clash only if they share some time. Ending at 30 and starting at 30 is fine.
- The answer uses the diary numbers, not the places after sorting.
- Equal starts always clash with each other, and the shorter one is named first.

> **Note:** Only the first clash in start order matters. Later clashes are ignored.

## Coming Up With The Solution

### Example 1: four meetings written out of order

Take meetings (40, 50), (5, 15), (15, 25), (20, 30). In start order they are 2, 3, 4, 1. Meetings 2 and 3 touch at 15, so they are fine. Meeting 4 starts at 20, but meeting 3 ends at 25. The answer is `3 4`.

**Why this example?** It has a touching pair before the real clash, so a check with the wrong sign stops too early.

### Brute force

Take the meetings in start order and compare each with all earlier ones. With 50000 meetings and no clash this is more than a billion comparisons.

### Optimal

Sort the meeting numbers by start, then end, then number. Suppose no clash has been seen so far. Then the earlier meetings lie one after another, and the previous one ends last. So a new meeting clashes with some earlier one exactly when its start is smaller than the previous end. One scan is enough after sorting.

## Writing The Solution

Read the input, call `firstClash`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-librarian-meetings-tha-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: writing `<=` in the comparison, which turns two touching meetings into a false clash.

**Sort by start and the only possible first clash is between neighbours.**
