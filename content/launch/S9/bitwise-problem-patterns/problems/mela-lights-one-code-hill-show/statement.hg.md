Mele ke upar `n` bulbs ki ek ladi latki hai, aur bulb `i` ki brightness `a[i]` hai. Controller ek **code** `x` (non-negative integer) leta hai aur har bulb ko `a[i] ^ x` kar deta hai, jahan `^` bitwise XOR hai.

Show tab accha lagta hai jab nayi brightness ek **pahadi** banaye: pehle bulb se ek peak bulb tak **strictly badhe**, aur phir aakhri bulb tak **strictly ghate**. Peak koi bhi bulb ho sakta hai, pehla ya aakhri bhi, isliye sirf badhne wali ya sirf ghatne wali line bhi pahadi hai.

**Wo sabse chhota code `x` batao jo ladi ko pahadi bana de, ya `-1` agar koi code aisa nahi karta.**

Function `hillCode(n, a)` likho (Python aur C me: `hill_code`) jo ye code lautaye.
