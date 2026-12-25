## Problem

**How do you keep every row of the rooms that pass a rule about the whole room?**

```text
Input       Output
1           asha 4 5
5 6         chand 4 1
asha 4 5
binu 2 9
chand 4 1
dev 3 2
esha 3 3
```

Room 4 has asha and chand with 5 and 1 late entries, a total of 6, which meets the limit of 6. Room 2 has 9 but only one resident. Room 3 adds up to 5. So only the two rows of room 4 are returned, in the order they had.

## Understand The Problem

- The rule is about a room, the output is about its residents.
- A register can end with no rows, and then the program prints `none`.

> **Note:** a lone resident is never called, however late.

## Coming Up With The Solution

### Example 1: rooms mixed together

Take limit 4 and rows `(room 7, 1)`, `(room 9, 30)`, `(room 7, 3)`. Room 7 has two rows and total 4, so it passes. Room 9 has one row, so it fails in spite of 30. The result is the first and the third row, still in that order.

**Why this example?** it tests both parts of the rule, and the kept rows are not next to each other.

### Brute force

For every row, look at every row of the same room, count and add, then decide. About `n * n` steps, and the same room is added again and again.

### Optimal

Pandas can ask the question once per room. `groupby("room").filter(fn)` calls `fn` on each group and keeps all rows of the groups that answer True, in their original order. It calls your function group by group in Python, so with many rooms a mask is quicker: `transform("size")` and `transform("sum")` put the room's count and total on every row, and `df[(count >= 2) & (total >= limit)]` selects the same rows.

## Writing The Solution

Read the input, call `rooms_to_call`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: filtering with `df["late"] >= limit`, which looks at one resident at a time and drops roommates that should be called together.

**When a rule belongs to the group, keep or drop the whole group.**
