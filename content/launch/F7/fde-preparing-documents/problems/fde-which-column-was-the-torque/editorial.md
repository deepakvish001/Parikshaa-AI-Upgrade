## Problem

**Cut a section into parts of a limited length without ever parting a row from its column names.**

```text
Input
1
{"lines": ["Table 5: cover", "| screw | Nm |", "| M8 | 25 |", "| M10 | 49 |", "Dry the seat.", "Tighten crosswise.", "Look for leaks after an hour."], "size": 90}

Output
[["Table 5: cover", "| screw | Nm |", "| M8 | 25 |", "| M10 | 49 |", "Dry the seat.", "Tighten crosswise."], ["Look for leaks after an hour."]]
```

Text and table fit together into 90 characters, so the first six lines are one part.

## Understand The Problem

- The caption often holds what the table does not say: the pump, the unit, the edition.
- A repeated head costs some characters in every piece. Without it the piece is worth nothing.
- A row is never cut.

> **Note:** Look at the longest tables of the customer before you choose `size`. A limit below the head of a table makes pieces of one row each.

## Coming Up With The Solution

### Example 1: a table with a head of 25 characters and rows of 10, size 50

The table has 7 rows, 95 characters in all. A piece has room for 2 rows, 25 + 20 = 45, and a third would make 55. So the pieces have 2, 2, 2 and 1 rows, and the last one has 15 characters left for the text that follows.

**Why this example?** It shows that the head takes its room again in each piece.

### Brute force

Measure each candidate part anew by joining its lines. It is easy to trust, and slow for a long section.

### Optimal

First bring the lines into groups: one line, or caption, names and rows. Then place the groups with one number, the room left in the last part. A group that fits goes in, one that fits into an empty part begins it, and only a table too long for that is cut, row by row, with a copy of its head for each piece.

## Writing The Solution

Read the input, call `cut_page`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for n characters and the extra space is O(n).

Common mistake: Filling the parts line by line and mending the tables afterwards. The caption is then already in another part, and there is no simple way back.

**Decide what belongs together before you count.**
