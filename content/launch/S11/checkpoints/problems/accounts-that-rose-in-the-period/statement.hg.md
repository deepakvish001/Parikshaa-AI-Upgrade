Ledger ke `q` periods me se har ek ke liye gino ki kitne accounts risen hain.

- Ledger me `n` entries time ke order me hain. Entry `i` kehti hai ki account `a` ka balance `x` dikha.
- Period entries `l, l+1, ..., r` ka block hai. Block ke bahar wali entries nahi gini jaati.
- Account ka **opening balance** block me uski pehli entry wala balance hai.
- Account **risen** hai agar usi block ki kisi baad wali entry me balance uske opening balance se strictly bada ho.

Jis account ki block me koi entry nahi, ya sirf ek entry hai, wo risen nahi hai. Account ek hi baar gina jaata hai, chahe wo opening balance se kai baar upar jaaye ya baad me phir gir jaaye.

Function `risenAccounts(n, account, balance, queries)` likho (Python aur C me: `risen_accounts`). **Har period ke risen accounts ki ginti, diye gaye order me, return karo.**
