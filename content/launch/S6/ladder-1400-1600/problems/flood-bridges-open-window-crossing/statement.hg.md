**Gaon `1` se gaon `n` par pahunchne ka sabse pehla minute batao, ya kabhi na pahunch sako to `-1`.**

- `n` gaon aur `m` two-way pul hain.
- Har pul `a` minute **khula**, phir `b` minute **band** rehta hai, aur ye dohraata hai. Har cycle minute `0` par khule hisse se shuru hota hai.
- Paar karne me `w` minute lagte hain. Minute `s` par tabhi shuru kar sakte ho jab `s` se `s + w` tak **ek hi** khule hisse ke andar ho. Theek band hote waqt pahunchna chalta hai.
- Tum minute `0` par shuru karte ho. Gaon me ruk sakte ho, pul par kabhi nahi.

`earliestArrival(n, bridges)` likho (Python aur C me: `earliest_arrival`). Har bridge `u v w a b` hai.
