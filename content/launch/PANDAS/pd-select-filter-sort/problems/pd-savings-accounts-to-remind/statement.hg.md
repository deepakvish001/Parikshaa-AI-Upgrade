Ek post office apne savings accounts `accounts` table mein rakhta hai, columns `acc` (account number), `scheme` (ek word), `balance` aur `days idle` (aakhri deposit ke baad kitne din). `days idle` ke naam mein **space** hai, dhyaan do.

Account ko chitthi tab jaati hai jab uska `scheme` `closed_scheme` ke barabar **na** ho, aur inme se kam se kam ek baat sahi ho:
- `balance` `min_balance` se kam ho **aur** `days idle` `idle_limit` se zyada ho,
- `balance` theek `0` ho.

**Function `accounts_to_remind(accounts, closed_scheme, min_balance, idle_limit)` likho.** Chitthi wale accounts ki rows table ke order mein return karo.

Program kai test cases padhta hai, har ek ke liye tumhara function ek baar call karta hai aur account numbers print karta hai. Aisa rule chhote mein likhne ke liye table ka `query` method hai.
