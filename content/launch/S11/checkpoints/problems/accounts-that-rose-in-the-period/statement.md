A bank auditor has a ledger with `n` entries, written in order of time. Entry `i` says that account `a` showed the balance `x`.

The auditor studies `q` periods. A period is the block of entries `l, l+1, ..., r`. Inside a period, the **opening balance** of an account is the balance in its first entry of that block. The account has **risen** if some later entry of the same block shows a balance strictly larger than the opening balance.

**For every period, find how many accounts have risen.** Entries outside the block do not count. An account with no entry, or only one entry, in the block has not risen. An account is counted once, even if it goes above its opening balance many times or falls again afterwards.

Write the function `risenAccounts(n, account, balance, queries)` (in Python and C: `risen_accounts`) that returns one answer for each period, in the given order.
