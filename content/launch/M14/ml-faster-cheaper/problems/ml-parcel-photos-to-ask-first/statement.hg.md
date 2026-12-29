Insaan se label karwane ke liye `b` photos chuno: sabse zyada doubtful wali, jo ek doosre se door hon.

**`photos_to_ask(chances, places, b, d)` likho.** `chances` `(n, c)` integers: `chances[i]` ka jod 1000 (hazaar mein hisse). `places` `(n, k)` integers: `places[i]` photo `i` ka point.

Photo ka **margin** uska sabse bada chance minus doosra sabse bada (sabse bada do baar ho to 0). Photos ko line mein lagao: chhota margin pehle, tie par chhota index. Phir:

1. **Pehli walk.** Line par neeche chalo; photo lo agar li gayi **har** photo se uski Euclidean doori kam se kam `d` ho. Warna chhod do. `b` par ruko.
2. **Doosri walk.** `b` se kam hon to line phir se chalo aur chhodi hui photos doori dekhe bina lo, jab tak `b` na ho.

**`b` photos ke indices lene ke order mein, aur pehli walk se kitni aayi, return karo.** Inputs ko mat badalna.

20000 photos aur `b` 1200 tak ho sakte hain; har photo ko har li gayi photo se compare karne wala seedha Python loop bahut slow hai.
