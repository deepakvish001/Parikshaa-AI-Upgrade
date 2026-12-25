Ek kirana dukaan rupaye aur paise mein bill banati hai, jaise `0.10` ya `249.75`. Customer kuch paisa deta hai. Counter ko batana hai ki paisa bilkul sahi hai, kitna wapas dena hai, ya kitna abhi baaki hai. Jawab **paise tak** sahi hona chahiye, jabki JavaScript mein `0.1 + 0.2` bilkul `0.3` nahi hota.

**`settle(prices, paid)` likho.** `prices` numbers (rupaye) ka array hai aur `paid` ek number (rupaye). Har ek mein point ke baad zyada se zyada do digits hain. Ek string return karo:

- `"EXACT"` jab `paid` bill ke barabar ho;
- `"CHANGE x"` jab `paid` zyada ho, jahan `x` wapas dene wala paisa hai;
- `"SHORT x"` jab `paid` kam ho, jahan `x` baaki paisa hai.

`x` hamesha point ke baad theek do digits ke saath likha jaata hai, jaise `3.50` ya `0.05`.

Function ke aas paas ka program kai bills padhta hai aur har bill ka ek jawab print karta hai.
