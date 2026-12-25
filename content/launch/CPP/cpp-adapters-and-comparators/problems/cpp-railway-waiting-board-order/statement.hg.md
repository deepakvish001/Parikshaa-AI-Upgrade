Ek railway station apna waiting board `set<Passenger, Ahead>` mein rakhta hai. `Passenger` mein `int` members `pnr`, `age` aur `stamp` (booking ka time) hain. `60` ya usse zyada age wale **senior** hain. Board ka order ye hai:

1. har senior har non-senior se aage hai;
2. do seniors mein bada (zyada umar wala) aage hai;
3. warna (ek hi age ke do seniors, ya do non-seniors, **unki age kuch bhi ho**) chhota `stamp` aage hai;
4. `stamp` bhi same ho: chhota `pnr` aage hai.

**Comparator `Ahead` likho.** Jab `a`, `b` se aage khada ho to wo `true` return kare. Alag `pnr` wale saare passengers board par rehne chahiye.

Iske aas paas ka program likha hua hai.
