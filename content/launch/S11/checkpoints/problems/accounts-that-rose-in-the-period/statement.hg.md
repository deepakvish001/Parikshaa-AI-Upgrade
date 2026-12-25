Bank ke auditor ke paas `n` entries wala ek ledger hai, jo time ke order me likha gaya hai. Entry `i` kehti hai ki account `a` ka balance `x` dikha.

Auditor `q` periods dekhta hai. Ek period entries `l, l+1, ..., r` ka block hai. Period ke andar kisi account ka **opening balance** us block me uski pehli entry wala balance hai. Account **risen** hai agar usi block ki kisi baad wali entry me balance opening balance se strictly bada ho.

**Har period ke liye batao ki kitne accounts risen hain.** Block ke bahar wali entries nahi gini jaati. Jis account ki block me koi entry nahi, ya sirf ek entry hai, wo risen nahi hai. Account ek hi baar gina jaata hai, chahe wo opening balance se kai baar upar jaaye ya baad me phir gir jaaye.

Function `risenAccounts(n, account, balance, queries)` likho (Python aur C me: `risen_accounts`) jo har period ka jawab diye gaye order me lautaye.
