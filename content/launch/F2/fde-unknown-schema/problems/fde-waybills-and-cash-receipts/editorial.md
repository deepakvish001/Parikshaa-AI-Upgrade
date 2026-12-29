## Problem

**Find out how many waybills have 0, 1, 2 or more receipts, so that we know what a join of the 2 tables will do.**

## Understand The Problem

"One to one" is a promise. If it is false in one direction, a report shows a waybill twice and counts its money twice. If it is false in the other, waybills disappear. Both faults are hard to see later, and easy to see now.

- 0 receipts: the cash never came, or nobody typed it.
- 2 or more: the money came in parts, or a receipt was typed twice.

> **Note:** The result is small, whatever the size of the tables. You can read it aloud in a meeting.

## Coming Up With The Solution

**Why this example?** Sample 1 shows a waybill with 2 receipts. Sample 2 shows waybills with none, together with receipts that belong to nobody.

Count twice. First, each waybill gets its number of receipts. Then the waybills are grouped by that number.

The first count must start from `WAYBL`, with a `LEFT JOIN`. If we group `CASH_RCT` alone, a waybill without a receipt is never seen, and stray receipts slip in.

> **Note:** For a waybill with no receipt, `LEFT JOIN` gives 1 row of NULLs. `COUNT(*)` counts that row and says 1. `COUNT(r.rcno)` says 0. `COUNT(r.amt)` is a trap too: an amount can be NULL in a real receipt.

## Writing The Solution

The first tab counts through a join. The second counts inside each row. The third groups the receipts first and then joins.

[[code-tabs]]

## Testing / Reflection

Try waybills with no receipts at all, a receipt with no amount, and receipts with no waybill. The `waybills` column must add up to all the waybills.

**Time complexity:** with `W` waybills and `R` receipts, `O(W + R log R)`: the receipts are sorted by waybill once, or an index on `CASH_RCT.WBNO` does it. The second tab needs that index: without it, each waybill reads all the receipts, `O(W · R)`.

**Never ask only "is it one to one?". Ask how many have 0, 1 and more.**
