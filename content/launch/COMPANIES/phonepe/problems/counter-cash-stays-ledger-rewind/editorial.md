## Problem

**Run a ledger with marks and rewinds where cash survives, and report the richest account.**

```text
Input         Output
3 9           100
CASH 1 100    OK 1
SEND 1 2 60   OK
MARK noon     40
CASH 3 40     OK 2
SEND 2 3 50   3 90
RICH          OK 1
BACK noon     40
BALANCE 3     2 60
RICH
```

Transfer 1 happens before the mark `noon`, transfer 2 after it. BACK noon undoes only transfer 2, so account 2 gets 50 back and account 3 keeps the 40 rupees of cash.

## Understand The Problem

- Only sends and reversals can be undone.
- A mark stays after BACK, so you can rewind to it again.
- Balances can need 64 bits.

> **Note:** After a rewind no balance is negative: it equals its value at the mark plus the cash received since.

## Coming Up With The Solution

### Example 1: a reversal undone by a rewind

Account 1 gets 8 rupees and sends 8 to account 2. Put a mark, then reverse that transfer: account 1 has 8 again. BACK to the mark: the reversal is undone, account 2 holds 8, and the transfer can be reversed once more.

**Why this example?** It shows that a reversal is also an action that must be written in the log.

### Brute force

Scan all accounts for every RICH, or copy all balances at every MARK. With a million accounts and 80000 commands this is tens of billions of steps.

### Optimal

Append every successful send or reversal to one log. A mark stores the log length, and for each name keep the positions of its marks on the mark stack. BACK pops log entries down to that length and applies each one backwards; an entry is popped once, so all rewinds together are cheap. A max segment tree over the accounts, preferring the left child on ties, answers RICH at its root.

## Writing The Solution

Read the input, call `runLedger`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:counter-cash-stays-ledger-rewi-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: saving a full snapshot of balances at a mark. It is slow, and restoring it also throws away the cash.

**Log the changes you may need to undo, and nothing else.**
