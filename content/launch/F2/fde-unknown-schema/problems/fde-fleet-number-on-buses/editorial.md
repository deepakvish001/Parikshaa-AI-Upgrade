## Problem

**Find every reason why `FLT_NO` cannot be the key of `BUS_MST`: values on 2 or more rows, and rows with no value.**

## Understand The Problem

People at the depot are sure, but they talk about the buses they see today. The table remembers 20 years. When an old bus was sold, its number was painted on a new one.

A key promises 2 things: no value repeats, and no value is missing. Both must be checked.

> **Note:** A join on a repeated number does not fail. It quietly gives each trip to 2 buses, and the totals grow.

## Coming Up With The Solution

**Why this example?** Sample 1 shows the repeat and sample 2 the missing number. In sample 2 nothing repeats, so a check for repeats alone would say "yes, a key", and bus 2 would vanish from every join.

`GROUP BY flt_no` makes one group for each value. For grouping, all NULLs go into 1 group, although NULL is not equal to NULL in a comparison. So one query can see both faults.

Keep a group when it has more than 1 row, or when it is the NULL group. This is a question about groups, so it goes into `HAVING`.

> **Note:** Use `COUNT(*)`. `COUNT(flt_no)` skips NULL, and would show 0 for the group of missing numbers.

## Writing The Solution

The first tab uses one `HAVING` with 2 conditions. The second writes the 2 reasons apart.

[[code-tabs]]

## Testing / Reflection

Try one number on 4 buses, a bus entered twice with the same plate, and a table where all is well.

**Time complexity:** `O(n log n)` for `n` buses, as grouping sorts the values. With an index on `FLT_NO` they come sorted, and it is `O(n)`.

**Before you join on a column, let the data tell you whether it is a key.**
