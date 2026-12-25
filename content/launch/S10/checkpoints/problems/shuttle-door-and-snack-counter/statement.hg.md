Kavya airport ke lounge me wait kar rahi hai. Minutes ke number `0, 1, 2, ...` hain.

- Shuttle bus har `a` minute ke block ke pehle `u` minutes me lounge ke gate par khadi rehti hai. Yaani minute `t` par wo wahan hai jab `t mod a < u`.
- Snack counter har `b` minute ke block ke pehle `v` minutes me khula rehta hai. Yaani minute `t` par wo khula hai jab `t mod b < v`.

Jis minute par bus gate par ho aur counter khula ho, wo minute **lucky** hai.

**`k`-va lucky minute batao.** Minute `0` hamesha pehla lucky minute hai.

Function `luckyMinute(a, u, b, v, k)` likho (Python aur C me: `lucky_minute`).
