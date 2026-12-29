## Problem

**Count the diesel rows of every depot day, and show the days on which there are none.**

## Understand The Problem

`GROUP BY` can only speak of days that are in the table. The lost days are exactly the ones that are not. So we need a full calendar from somewhere else.

2 rules of the depot decide which day a row belongs to:

- The day starts at 04:00, so a row at 02:00 is work of the day before.
- `1900-01-01 00:00` is not a day. It is an old way to say "not known".

> **Note:** One row of 1900 in the calendar gives a list of more than 45000 days, nearly all with 0. Look at the smallest and the greatest date of a table before you build on them.

## Coming Up With The Solution

**Why this example?** Sample 1 shows 2 lost days. Sample 2 has a row at 03:59 and a last row after midnight. If only the counts are moved by 4 hours and the ends of the calendar are not, an empty 5 November appears at the end.

So move the time once, at the start, and never touch `iss_at` again. `DATE(iss_at, '-4 hours')` gives the depot day. From these days we take both the counts and the 2 ends.

The calendar starts at the first day and adds 1 day until it reaches the last. A `LEFT JOIN` then keeps the days with no count, and `COALESCE` writes 0.

> **Note:** `MIN` over no rows gives one row with NULL, not an empty result. `HAVING COUNT(*) > 0` stops that row, so an empty table gives an empty list.

## Writing The Solution

The first tab builds the whole calendar. The second jumps from each day to the next one in the table and fills only the gaps.

[[code-tabs]]

## Testing / Reflection

Try one row at night, a gap over 29 February, and a table where no time was ever typed.

**Time complexity:** with `n` rows and `D` days, `O(n log n + D log D)`.

**First agree what a day is; then look for the days that are not there.**
