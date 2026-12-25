Ek town me **one-way** ring road hai jispar `S` stops hain, `1` se `S` tak. Auto sirf stop `x` se `x+1` par, aur `S` se wapas `1` par jaata hai. Ek link 1 minute leta hai. Tumhare paas `K` autos hain, `1` se `K` tak, har ek apne start stop par khada hai.

**Ek booking application likho**, class `AutoStand(S, W, stops)` teen methods ke saath. Commands ka time kabhi kam nahi hota.

`BOOK t from to` (method `book`): minute `t` par `from` par khada rider `to` jaana chahta hai. Auto ride le sakta hai agar wo **free** ho aur `from` tak zyada se zyada `W` minute me pahunch sake. Inme se wo chuno jiska
1. `from` tak ka drive sabse chhota ho,
2. phir ab tak ki kamai sabse kam ho,
3. phir number sabse chhota ho.

Chuna hua auto `t` se tab tak busy hai jab tak rider ko `to` par na utaar de, minute `t + drive + ride` par. Us minute se wo phir free hai aur `to` par khada hai. Fare `30` hai 3 links tak ki ride ka, aur har agle link ka `7`. Rider tak ka drive free hai. Fare turant auto ki kamai me judta hai. Accept hui rides ke number `1, 2, 3, ...` hain.

Jawab: `BOOKED ride auto fare pickup`, jahan `pickup` wo minute hai jab auto rider tak pahunchta hai. Errors, isi order me check hote hain: `BAD STOP` (`from` ya `to` `1..S` me nahi), `SAME STOP` (`from` aur `to` same), `NO AUTO` (koi auto ride nahi le sakta).

`WHERE t a` (method `where`): agar minute `t` par auto `a` free hai to `FREE stop`, warna `BUSY stop minute`, yaani uski ride ka drop stop aur drop minute.

`EARN a` (method `earn`): `rides money`, auto `a` ki accept ki hui rides aur unka total fare.

`WHERE` aur `EARN` me agar `a` `1..K` me nahi hai to `NO SUCH AUTO`.
