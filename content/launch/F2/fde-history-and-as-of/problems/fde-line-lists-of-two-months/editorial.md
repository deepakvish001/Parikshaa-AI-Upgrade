## Problem

**Compare two full lists and write one row for every difference.**

## Understand The Problem

The billing company keeps no log, so the change has to be read from two pictures of the same lines. What happened between the two dates and was undone again stays unseen; tell Sunita that.

> **Note:** A list of changes can be checked. Lines in November, plus added, minus removed, must be the number of lines in December.

## Coming Up With The Solution

Take sample 1. L-101 is in both lists with 799 and 699: a price change. L-103 is only in November: removed. L-105 is only in December: added. **Why this example?** It has a line that is only on one side for each side, which a plain inner join would never show.

The price column has a trap. A price that was not typed in is NULL, and NULL `<>` 499 is not true. `IS NOT` answers yes there, and no when both are NULL. Changing NULL to 0 first is also wrong: a free line and a missing price are not the same news.

## Writing The Solution

Four `SELECT`s with the same columns, joined by `UNION ALL`. A line with a new plan and a new price passes two of them, and so gets its two rows.

[[code-tabs]]

## Testing / Reflection

Try a list that is empty on one side, a line with both changes, and every pair of NULL, 0 and a number. **Time complexity:** `O(N log N)` for `N` lines, because `line_no` is the key and each lookup is short.
