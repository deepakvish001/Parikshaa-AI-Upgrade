## Problem

**For each period of the ledger, count the accounts that go above their opening balance inside it.**

```text
Input   Output
6 3     2
1 50    0
2 30    1
1 40
2 35
1 60
2 20
1 6
1 3
3 6
```

The whole ledger has two risen accounts. Entries 1 to 3 have none. Entries 3 to 6 have only account 1.

## Understand The Problem

- The opening balance depends on where the period starts.
- A rise needs a strictly larger balance, and it must come before the period ends.
- Each account is counted at most once.

> **Note:** Do not start from the period. Start from an entry and ask which periods it opens.

## Coming Up With The Solution

### Example 1: one account, falling then rising

Take one account with balances 8, 3, 5. Entry 1 (balance 8) has no larger balance later, so starts at 1 never count. Entry 2 (balance 3) has its next larger balance at entry 3. So the periods with `l = 2` and `r ≥ 3` count it. Entry 3 has nothing larger.

**Why this example?** It shows that a rise inside a period is not enough: it must be above the opening balance.

### Brute force

Scan every period and keep the first balance of each account. That is up to 1.6 billion steps.

### Optimal

Entry `i` is the opening entry of its account exactly when `l` lies after the previous entry of the account and not after `i`. From that opening, the account has risen exactly when `r` is at least the position of the next strictly larger balance of the same account, found with one stack per account. The `l` ranges of one account never overlap, so nothing is counted twice. Sort the periods by `r`, add 1 on the range of `l` when `r` reaches that position, and read the value at `l` with a counting tree.

## Writing The Solution

Read the input, call `risenAccounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:accounts-that-rose-in-the-peri-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: adding 1 for every entry that has a larger one later, without limiting `l`. Then an account with a high opening balance is still counted.

**When a property depends on the first element of a range, ask for which starts each element is that first one.**
