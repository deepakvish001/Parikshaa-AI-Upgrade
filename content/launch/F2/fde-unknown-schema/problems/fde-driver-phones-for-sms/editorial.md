## Problem

**Count how many drivers have a phone that a person typed, and how many have one of the 3 kinds of "nothing".**

## Understand The Problem

An old column says "I do not know" in several ways, because each form of the last 20 years had its own.

- NULL: nobody was ever asked.
- Empty text, or only spaces: somebody skipped the box.
- `0000000000`: the form filled it in.

> **Note:** NULL is not equal to anything, not even to NULL. `phn = NULL` never finds a row; `phn IS NULL` does.

## Coming Up With The Solution

**Why this example?** Sample 1 has every kind at least once. `COUNT(phn)` would give 6 of 7 there, and the manager would believe that 6 drivers get the SMS. Really it is 3.

Take the kinds one at a time. A `CASE` without `ELSE` gives 1 for a row of that kind and NULL for the rest, and `COUNT` skips NULL. So one pass over the table gives all 5 numbers.

`TRIM` of NULL is still NULL, and a comparison with NULL is never true. So a NULL phone falls into `no_value` alone.

> **Note:** `SUM(CASE ... ELSE 0 END)` works too, until the table is empty: then it gives NULL, and `COUNT` gives 0.

## Writing The Solution

The first tab does it in one pass. The second asks 5 small questions; it is easy to read, but reads the table 5 times.

[[code-tabs]]

## Testing / Reflection

Check that the 4 kinds add up to `drivers`. If they do not, a kind is missing or counted twice.

**Time complexity:** `O(n)` for `n` drivers, as every row is read once. No index helps, since all rows are needed.

**Tell the manager the number you can use, not the number that is not NULL.**
