Wo savings accounts chuno jinhe chitthi jaani chahiye.

`accounts` me columns `acc` (account number), `scheme` (ek word), `balance` aur `days idle` (aakhri deposit ke baad ke din; naam me **space** hai) hain.

Account ko chitthi tab jaati hai jab `scheme` `closed_scheme` **na** ho, aur inme se koi ek baat sahi ho:
- `balance` `min_balance` se kam **aur** `days idle` `idle_limit` se zyada,
- `balance` theek `0`.

**`accounts_to_remind(accounts, closed_scheme, min_balance, idle_limit)` likho.** **Wo rows return karo**, table ke order me.

Program kai test cases ke liye function call karke account numbers print karta hai. Aisa rule chhote me likhne ke liye table ka `query` method hai.
