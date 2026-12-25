Mandi me baingan ke crates ek line me rakhe hain, number `1` se. Crate `i` ka grade `a[i]` aur width `d[i]` hai. Ek trader ko apni dukaan ke saamne ke liye **theek `k` crates** chahiye, **usi order me jisme wo line me khade hain**.

Chauda crate apne peeche ki jagah rok leta hai: agar wo crate `i` leta hai, to agla crate position `i + d[i]` **ya uske baad** ka hona chahiye.

Do choices ko pehle grade se compare karo; barabar ho to doosre se, aur aise hi aage. Pehle fark par jiska grade bada hai, wahi behtar hai.

**Sabse achhi choice ke grades print karo.** Agar `k` crates chune hi nahi ja sakte, to `-1` print karo.

Function `bestRow(k, a, d)` likho (Python aur C me: `best_row`).
