Ek mine me `n` caves hain. Cave `1` mine ke muh par hai, aur baaki har cave kisi purani cave se khodi gayi, dono ke beech ek tunnel hai. To kisi bhi do caves ke beech theek ek raasta hai.

Kuch caves me paani bhar jaata hai, aur pump crews taiyaar khade hain. Cave `v` ki crew ko apna pump chalu karne me `a` minutes lagte hain. Phir wo tunnels me pipe badhati hai, har minute ek tunnel, jis taraf chahe. Uska pipe `r` tunnels tak ka hai, usse zyada nahi. To jo flooded cave `d` tunnels door hai, wahan uska pipe minute `a + d` par pahunchta hai, par sirf tab jab `d ≤ r`. Crew apni hi cave me bhi pump kar sakti hai: tab `d = 0`.

Shuru me na koi crew hai aur na koi flooded cave. Phir ek ke baad ek `q` cheezein hoti hain:

- `1 v a r`: numbers `a` aur `r` wali ek crew cave `v` me aati hai. Is waqt `v` me koi crew nahi hai.
- `2 v`: cave `v` ki crew ghar jaati hai.
- `3 v`: cave `v`, jo sookhi thi, flooded ho jaati hai.
- `4 v`: cave `v`, jo flooded thi, phir se sookhi ho jaati hai.

**Har line ke baad wo sabse chhota minute batao jab koi crew apna pipe kisi flooded cave tak pahuncha sakti hai**, agar abhi maujood saari crews minute 0 par taiyaari shuru karein. Agar koi crew kisi flooded cave tak nahi pahunch sakti, to jawab `-1` hai. Ye sirf ek plan hai: koi pump sach me nahi chalta, aur kuch nahi badalta. Ek cave flooded bhi ho sakti hai aur usme crew bhi ho sakti hai.

Function `firstPumping(n, p, ops)` likho (Python aur C me: `first_pumping`) jo `q` jawab kram se lautaye.
