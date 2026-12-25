## Problem

**How can every row be compared with a number that belongs to its whole room?**

```text
Input        Output
1            asha 0 YES
4            binu 0 NO
asha 12 8    chand 6 NO
binu 7 5     dev 0 NO
chand 12 2
dev 7 5
```

Room 12 holds asha with 8 hours and chand with 2. The best is 8 and the average is 5, so asha has gap 0 and is above, while chand is 6 behind. Room 7 has two equal students, so both have gap 0 and neither is above the average.

## Understand The Problem

- The answer has one line per student, not one line per room.
- The order of the input must be kept, even when rooms are mixed.

> **Note:** "above" is strict, so a student sitting exactly on the average gets `NO`.

## Coming Up With The Solution

### Example 1: a mixed room list

Take rows `(room 2, 4)`, `(room 1, 9)`, `(room 2, 10)`. Room 2 has maximum 10 and mean 7. Room 1 has maximum 9 and mean 9. Written on the rows, the maxima are 10, 9, 10, so the gaps are 6, 0, 0. The means are 7, 9, 7, so only the last row is above.

**Why this example?** the two rows of room 2 are not next to each other, yet each still gets its own room's numbers.

### Brute force

For every row, scan all rows, keep the ones with the same room, and compute their maximum and sum. That is about `n * n` steps, 9 million at the limit, and a lot of hand written loops.

### Optimal

An aggregation such as `agg("max")` shrinks each room to a single value, indexed by the room number. You would then have to join it back to the rows. `transform` does both at once: it computes the value per group and repeats it on every row of that group, keeping the original index. So `hours.transform("max") - df["hours"]` subtracts row by row, and the comparison with `transform("mean")` works the same way.

## Writing The Solution

Read the input, call `study_gap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: subtracting `df.groupby("room")["hours"].max()` from the column directly; its index is the room number, so pandas lines up wrong rows and gives missing values.

**Use `agg` for one row per group, and `transform` for one value per row.**
