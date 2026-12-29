## Problem

**Find the 1 last scan of each copy, and list the copy if that scan is not a return.**

## Understand The Problem

What happened at 16:42? The clerk lent the book on Anwar's card by mistake, took it back and lent it to Leela. 3 scans, all in the same minute.

The old query finds the latest **time** of each copy and joins back on it. All 3 scans have that time. The return is thrown out by `WHERE`, the 2 lendings stay, and both readers are called.

The copies on the shelf are the same fault: lent and given back within a minute. The lending has the latest time too, so it stays.

> **Note:** `MAX` gives you a value, not a row. Joining back on it is safe only if the value is unique for each key. With minutes it is not, and with seconds it only fails less often.

## Coming Up With The Solution

**Why this example?** Sample 1 has the minute of 5521, a renewal, and a copy that came back.

We need an order without ties. The time comes first, because scans can arrive late. Inside a minute the greater `SCAN_NO` is later, as the technician says. `ROW_NUMBER` with that order gives exactly 1 row the number 1.

Then, and only then, ask whether that row is an `R`. If you look among the lendings only, a book that was given back in the same minute stays on the list.

## Writing The Solution

The first tab numbers the scans. The second goes in 2 steps: the last minute, then the last number in it.

[[code-tabs]]

## Testing / Reflection

Test a return that arrives after a newer lending, and a return nobody scanned. Then count: each `acc_no` may appear once.

**Time complexity:** `O(N log N)` for `N` scans.

**Ask "what if 2 are equal?" at every "latest".** The customer knows the answer, here the technician.
