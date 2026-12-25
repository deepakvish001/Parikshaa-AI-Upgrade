## Problem

**For each walk from l to r, count the coins that are richer than all coins before them in the walk.**

```text
Input              Output
8 5                4
5 3 8 9 2 8 1 10   2
2 1 8              4
2 3 6              2
1 6 12
2 1 8
2 4 8
```

From tray 1 the values are 5, 3, 8, 9, 2, 8, 1, 10. The new records are 5, 8, 9 and 10, so there are 4 stops.

## Understand The Problem

- A walk starts with nothing seen, so tray `l` is a stop.
- Equal values are not stops.
- A change stays for all later walks.

> **Note:** The stops of two parts of a row do not simply add up, because the first part hides small coins of the second.

## Coming Up With The Solution

### Example 1: a block entered with a large value

A block holds 4, 2, 6, 9. From its own start the stops are 4, 6, 9. Now enter it having seen 5. The stops are only 6 and 9, which are exactly the stored values above 5.

**Why this example?** It shows that the stored chain answers every entering value.

### Brute force

Walk tray by tray. One walk costs up to n steps, so all walks cost about a billion.

### Optimal

Cut the row into blocks of about √n trays and keep for each block the increasing chain of its records. A coin of the block stops the guide who saw M only if it is above M and above all earlier coins of the block, so the answer for the block is the number of chain values above M, found by binary search. The new best is the last chain value, if larger. Scan the partial blocks at both ends tray by tray. A change rebuilds one chain in √n steps. A walk costs about √n · log n.

## Writing The Solution

Read the input, call `countStops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:richer-coin-stops-on-tour-run]]

The time complexity is O(q · (√n + √n · log n)) and the extra space is O(n).

Common mistake: adding the whole chain of a block whenever its largest coin beats the best so far.

**Store what a block does for any entering value, not for one value.**
