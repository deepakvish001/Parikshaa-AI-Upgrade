## Problem

**For each section of the depot, count the staff rows that are live, deleted and test.**

## Understand The Problem

Old programs seldom remove a row. They write a flag, and every screen hides the flagged rows. You read the table itself, so nothing is hidden from you.

- The flag has 3 spellings for "deleted" and 4 for "not deleted", NULL among them.
- A test row stays a test row, even if someone pressed Delete on it.

> **Note:** Do not write `del_flg <> 'Y'` for live rows. For a NULL flag the answer is NULL, not true, and those people drop out of the roster.

## Coming Up With The Solution

**Why this example?** In sample 1, `WKS` has 3 rows and nobody live. If we filter with `WHERE` first, the section disappears; the manager should see its 0.

Give each row a name for its kind. A `CASE` stops at the first true condition, so its order is our rule: test, then deleted, then the rest. The rest is `ELSE`, and a flag that is NULL ends there by itself.

Then group by section and count each kind.

> **Note:** `LIKE 'TEST%'` also takes `Testina`. The space in `'TEST %'` protects her, and the name `TEST` alone needs its own check.

## Writing The Solution

The first tab names the kinds. The second marks 0 and 1 and finds the live rows by taking the other kinds away.

[[code-tabs]]

## Testing / Reflection

Try a NULL flag, a deleted test row, `Testina`, and a section where all have left. Always check that the 3 counts add up to all rows.

**Time complexity:** each of the `n` rows is read once, and grouping sorts them: `O(n log n)`.

**List what "deleted" means; let everything else be live, and show the customer both numbers.**
