**Wo sabse der wala minute nikalo jab tum village `1` se niklo aur phir bhi village `n` par time `T` tak ya usse pehle pahunch jao.** Minute `0` se pehle nahi nikal sakte. Agar ye mumkin nahi, to jawab `-1` hai.

Raaste dono taraf chale ja sakte hain, aur har raaste par gate ka niyam hai:

- Road `i` villages `u` aur `v` ko jodti hai, `len` minute leti hai, aur minute `open` se minute `close` tak khuli rehti hai.
- Us par kisi minute `s` par tabhi **ghus** sakte ho jab `s ≥ open` aur `s + len ≤ close` ho: us par poori walk khule time ke andar honi chahiye.
- Kisi bhi village me jitna chaho ruk sakte ho.

Function `latestStart(n, deadline, roads)` likho (Python aur C me: `latest_start`) jo ye minute lautaye.
