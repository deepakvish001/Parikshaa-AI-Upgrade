Ek lamba training job kai machines par chalta hai. Unmein se koi ek bhi fail ho, to poora job apne aakhri save par laut jaata hai. Tumhe tay karna hai ki do saves ke beech kitna kaam ho.

Run ka model, saare time hours mein:

- Job **pieces** mein hota hai. Ek piece `x` hours ka kaam hai aur phir `save` hours ka saving. Dono pure ho gaye, to piece hamesha ke liye safe hai.
- Piece chalte samay, kaam ho ya saving, agle failure tak ka time random aur exponential hai, mean `fail`. `s` hours bina failure nikalne ka chance $e^{-s / \text{fail}}$ hai. Pichhli kismat se kuch nahi badalta.
- Failure us piece ko phenk deta hai jo chal raha tha. Phir `restart` hours lagte hain, jisme kuch fail nahi ho sakta, aur wahi piece shuru se phir chalta hai.

$E(x)$ wo expected hours hain, saare failures aur restarts ke saath, jab tak `x` hours kaam wala piece safe na ho jaaye. `x` ka **slowdown** $E(x) / x$ hai.

**`plan_saves(work, fail, save, restart)` likho.** Chaaron 1-D float arrays hain, length `q`; position `i` job `i` ke baare mein hai. Har job ke liye return karo:

1. sabse kam slowdown wala gap `x > 0` (koi bhi real number),
2. wo sabse kam slowdown,
3. **barabar** pieces ki sabse achhi whole ginti `n ≥ 1`, jab job mein kul `work` hours ka kaam hai: har piece mein `work / n` hours ka kaam aur apna save hai, aakhri mein bhi,
4. us `n` ke saath poore job ke expected hours.

Do ginti ka kharch barabar ho to chhoti lo. Inputs ko mat badalna.

Function ke aas paas ka program jobs padhta hai aur result print karta hai.
