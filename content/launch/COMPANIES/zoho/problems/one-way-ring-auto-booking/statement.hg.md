Ek town me **one-way** ring road hai jispar `S` stops hain, `1` se `S` tak. Auto sirf stop `x` se `x+1` par, aur `S` se wapas `1` par jaata hai. Ek link 1 minute leta hai. Tumhare paas `K` autos hain, `1` se `K` tak, har ek apne start stop par khada hai.

**Ek booking application likho**, class `AutoStand(S, W, stops)` teen methods ke saath. Commands ka time kabhi kam nahi hota.

`BOOK t from to` (method `book`): minute `t` par `from` par khada rider `to` jaana chahta hai. **Busy auto bhi book ho sakta hai**: wo pehle se booked saare riders ko utaarne ke baad hi naye rider ki taraf chalta hai.

Har auto ke liye wo stop aur minute lo jahan wo **free** hai: uska aakhri drop, ya ride na ho to start stop aur minute `0`. Uska pickup minute hai `t` aur free minute me se baad wala, plus us stop se `from` tak ka drive. Auto ride le sakta hai agar pickup minute zyada se zyada `t + W` ho. Inme se wo chuno jiska
1. pickup minute sabse pehle ho,
2. phir free minute pehle ho (zyada der se khaali hai, ya jaldi khatam karta hai),
3. phir number sabse chhota ho.

Chuna hua auto rider ko minute `pickup + ride` par utaarta hai, jahan `ride` `from` se `to` tak ke links ki ginti hai. Wahi uska naya free minute hai, aur `to` naya free stop. Fare `10` per link hai. Lekin agar ride `S` se wapas `1` wala link use karti hai (yaani `from > to`), to har link `15` ka hai. Rider tak ka drive free hai. Fare turant auto ki kamai me judta hai. Accept hui rides ke number `1, 2, 3, ...` hain. Kamai **32 bits se badi** ho sakti hai.

Jawab: `BOOKED ride auto fare pickup`. Errors, isi order me check hote hain: `BAD STOP` (`from` ya `to` `1..S` me nahi), `SAME STOP` (`from` aur `to` same), `NO AUTO` (koi auto ride nahi le sakta).

`WHERE t a` (method `where`): agar auto `a` ka free minute zyada se zyada `t` hai to `FREE stop`, warna `BUSY stop minute`, yaani uska aakhri drop stop aur drop minute.

`EARN a` (method `earn`): `rides money`, auto `a` ki accept ki hui rides aur unka total fare.

`WHERE` aur `EARN` me agar `a` `1..K` me nahi hai to `NO SUCH AUTO`.
