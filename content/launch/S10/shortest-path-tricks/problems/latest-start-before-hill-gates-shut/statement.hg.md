Meera village `1` me rehti hai. Uska exam centre village `n` me hai, aur use wahan time `T` tak ya usse pehle pahunchna hai. Pahadi raaste dono taraf chale ja sakte hain, aur har raaste par forest gate ka niyam hai.

Road `i` villages `u` aur `v` ko jodti hai, `len` minute leti hai, aur minute `open` se minute `close` tak khuli rehti hai. Wo us par kisi minute `s` par tabhi **ghus** sakti hai jab `s ≥ open` aur `s + len ≤ close` ho: us par poori walk khule time ke andar honi chahiye. Wo kisi bhi village me jitna chahe ruk sakti hai.

**Wo sabse der wala minute nikalo jab wo village 1 se nikle aur phir bhi time par village n pahunch jaaye.** Wo minute `0` se pehle nahi nikal sakti. Agar ye mumkin nahi, to jawab `-1` hai.

Function `latestStart(n, deadline, roads)` likho (Python aur C me: `latest_start`) jo ye minute lautaye.
