For each of `q` periods of a ledger, count the accounts that rose.

- The ledger has `n` entries in order of time. Entry `i` says that account `a` showed the balance `x`.
- A period is the block of entries `l, l+1, ..., r`. Entries outside it do not count.
- The **opening balance** of an account is the balance in its first entry of the block.
- An account has **risen** if a later entry of the same block shows a balance strictly larger than its opening balance.

An account with no entry, or only one entry, in the block has not risen. An account is counted once, even if it goes above its opening balance many times or falls again afterwards.

Write the function `risenAccounts(n, account, balance, queries)` (in Python and C: `risen_accounts`). **Return the number of risen accounts for each period, in the given order.**
