## Problem

**Decide for every register row: keep, drop or ask, and give the rule that decided.**

## Understand The Problem

Finding the kept row is half of the work. The other half is what Tsering will read: a list where each dropped row names its winner and the rule on which it lost. Rows without a number are not copies of each other. We know nothing about them, so we ask.

> **Note:** Do not delete on the first day. Send this list, let her tick it, and keep the dropped rows in a table of their own.

## Coming Up With The Solution

Take van KA05M9, 4 rows. Row 1: flag NULL, no pass, changed 2026-01-01. Row 2: `N`, pass to 2026-04-30, changed 2025-06-01. Row 3 is equal to row 2. Row 4 has the same pass and was changed 2025-01-15. **Why this example?** A different rule removes each of the 3 dropped rows.

Rule 1: NULL and `N` both mean not checked, so all 4 are equal. Rule 2: row 1 has no pass and loses. Rule 3: row 4 is older and loses. Rule 4: row 2 has a smaller `row_id` than row 3. Row 2 stays, and the reasons are `SHORTER PASS`, `SAME, LATER ROW` and `OLDER ENTRY` for rows 1, 3 and 4.

## Writing The Solution

`clean` turns every NULL into a value that can be compared. An empty text as `valid_to` is smaller than any date. The `CASE` asks the rules in the order of the ranking, and always against the kept row `k`: compared with a neighbour, a row could lose on rule 4 to a row that itself lost on rule 2.

[[code-tabs]]

## Testing / Reflection

Count before you send it: `KEEP` lines must be as many as the different `van_key` values, and all lines together as many as the table's rows. **Time complexity:** `O(n log n)` for ranking `n` rows. The same list works for customers, shops or patients; only the rules change.
