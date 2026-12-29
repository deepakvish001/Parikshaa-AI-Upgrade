## Problem

**For every bill, find the price as it was known when the bill was made and as it is known today.**

## Understand The Problem

The two sides are not lying to each other. They read the same list at two different moments. With one question, "what was the price on 1 July?", there are two true answers, and the audit needs both.

> **Note:** This works only because nothing is overwritten. If a customer's price list is corrected in place, nobody can ever prove what was known then. Say so before the next audit, not after it.

## Coming Up With The Solution

Take three rows: 799 from 1 April; 899 from 1 July; and, typed in on 20 July, a withdrawal for 1 July. Ask for 5 August. **Why this example?** It has a later row that adds no price but removes one, and each short cut fails on it.

Filter the NULL away first, and 899 is alive again. Rank only by day, and the withdrawal is the newest: no price. The right order is: for 1 July the last word is the withdrawal, so 1 July drops out; the latest day left is 1 April, with 799.

A bill made on 5 July did not know the withdrawal: known then 899, known now 799, so `'corrected later'`.

## Writing The Solution

Rank inside each `valid_from` by time of typing, keep the first, remove NULLs, then rank by `valid_from`. The label `book` lets one query carry both moments. Compare with `IS NOT`, since a price that is not known is NULL.

[[code-tabs]]

## Testing / Reflection

Test a withdrawal that is entered again, a correction of an old period typed in last, and a bill made in the second of an entry. **Time complexity:** `O(B * E log E)` for `B` bills and `E` entries of one plan.
