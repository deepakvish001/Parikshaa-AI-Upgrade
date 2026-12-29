**`settle(prices, paid)` likho**, jo payment ko bill se **paise tak** sahi compare kare. `prices` numbers (rupaye) ka array hai aur `paid` ek number (rupaye). Har ek mein point ke baad zyada se zyada do digits hain. Dhyan do ki JavaScript mein `0.1 + 0.2` bilkul `0.3` nahi hota.

Ek string return karo:

- `"EXACT"` jab `paid` bill ke barabar ho;
- `"CHANGE x"` jab `paid` zyada ho, jahan `x` wapas dene wala paisa hai;
- `"SHORT x"` jab `paid` kam ho, jahan `x` baaki paisa hai.

`x` hamesha point ke baad theek do digits ke saath likha jaata hai, jaise `3.50` ya `0.05`.

Function ke aas paas ka program kai bills padhta hai, jaise `0.10` ya `249.75` wale prices, aur har bill ka ek jawab print karta hai.
