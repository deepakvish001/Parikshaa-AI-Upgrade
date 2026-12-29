## Problem

**Share 1 bank transfer among the bills of its note, oldest first, and show what each bill still owes.**

## Understand The Problem

The software looks for 1 transfer per bill. Real customers do not pay like that. A plain join is no help: it repeats the whole transfer beside each of its bills, so 910000 would be counted 3 times.

> **Note:** Whenever a payment row can match several bills, ask first: who gets how much? The customer has a rule for it, here "oldest first".

## Coming Up With The Solution

Put the bills of a note in a queue. **When its turn comes, a bill sees the transfer minus all older bills.** It takes what it needs, or what is there.

Say a transfer of 200000 meets 3 bills of 185000. **Why this example?** The first takes 185000, the second gets the last 15000. For the third the calculation says 200000 - 370000 = -170000. A bill cannot receive minus money, so we need a floor of 0 as well as the cap at the bill.

## Writing The Solution

A running sum over the note, minus the bill itself, is the amount of the older bills. `MIN` and `MAX` with 2 arguments are plain functions in SQLite, no aggregates. Bills of the same date need `inv_no` in the window's order: without it they are peers, and each one counts the others as older.

[[code-tabs]]

## Testing / Reflection

In the sample H-335 gets 910000 - 555000 = 355000 and still owes 200000.

**Time complexity:** `O(N log N)` for `N` rows in the notes: the window needs 1 sort.

**Common mistakes:** no floor at 0, no tie-break in the window, and an inner join to the bank, which hides the notes whose money is still on its way.
