## Problem

**Count the paying crossings of each booth, without losing the rows where a code is missing.**

## Understand The Problem

The query gives no error and the numbers look normal. Only the counter on the road shows that something is missing. Two columns can be NULL: the pass, when no tag was read, and the cancel flag, in old booths.

> **Note:** `<>` and `NOT IN` never say yes to a NULL. The answer is unknown, and `WHERE` throws unknown away.

## Coming Up With The Solution

Take 3 rows of booth S1: a TRIP pass with flag NULL, no tag with flag NULL, and no tag with flag `Y`. **Why this example?** Each column is NULL at least once, and 1 row really must go.

The old query asks `void_fl <> 'Y'`. For the first 2 rows that is unknown, so both go, though both paid. The fix is to say what a missing value means. A missing flag means not cancelled. A missing pass means a cash driver, who pays. Now rows 1 and 2 stay and row 3 goes: 2 paying crossings, 1 without a tag.

## Writing The Solution

`COALESCE` gives the flag its meaning. The pass gets its own `IS NULL`, with brackets, because `AND` binds before `OR`. `COUNT(*)` counts rows, and `COUNT(pass_cd)` counts only tags, so their difference is `no_tag`.

[[code-tabs]]

## Testing / Reflection

Run the old and the new query side by side and show Harpreet the rows that came back: she can match them with the counter. **Time complexity:** one scan of `n` rows and a sort of the booths. When a report has a `NOT IN` or a `<>`, always ask how many NULLs that column holds.
