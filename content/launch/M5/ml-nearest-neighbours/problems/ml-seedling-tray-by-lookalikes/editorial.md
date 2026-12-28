## Problem

**Give a new row the class that most of its `k` nearest known rows have.**

```text
Input    Output
2        0 2
5 2 3    1 1
10 4 0
12 5 0
20 9 1
22 8 1
14 6 1
13 6
4 1 2
10 3
20 1
30 2
40 0
25
```

In case 1 the three nearest rows are 4, 1 and 0. The very nearest says tray 1, but the other two say tray 0, so tray 0 wins with 2 votes.

## Understand The Problem

- `X` has one row for each known seedling and one column for each measurement.
- `k` says how many rows may vote, not how many trays there are.
- There are two different ties: in distance and in votes. Each has its own rule.

> **Note:** Nothing is learned in advance. The known rows themselves are the model, and all the work happens when a question comes.

## Coming Up With The Solution

### Example 1: heights only

Known heights 5 (tray 1), 9 (tray 0), 11 (tray 0), 30 (tray 1), lost seedling 8, `k = 3`. The distances are 3, 1, 3 and 22. Rows 1, 0 and 2 vote: tray 0, tray 1, tray 0. Tray 0 wins with 2 votes.

**Why this example?** It shows an equal distance, 3 and 3, that does no harm because both rows get in.

### Brute force

Search the nearest unused row `k` times. Each search reads all rows, so 10,000 voters among 20,000 rows need 200 million steps.

### Optimal

Subtract `q` from the whole table, square and add along each row. The root changes no order, so leave it out and stay with exact whole numbers. A stable sort of the indices keeps equal rows in index order. Count the trays of the first `k`; the first largest count belongs to the smallest tray number.

## Writing The Solution

Read the input, call `tray_for`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Letting the nearest row decide a vote tie. That is a possible rule, but not the one asked for here.

**Distance, order, count: and a clear rule wherever two things are equal.**
