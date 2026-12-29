Ek **one-way** ring road par `S` stops hain, `1` se `S`. Auto sirf stop `x` se `x+1` par, aur `S` se `1` par jaata hai; ek link 1 minute. `K` autos hain, `1` se `K`, har ek apne start stop par. **Ek booking application likho**, class `AutoStand(S, W, stops)` teen methods ke saath. Commands ka time kabhi kam nahi hota.

`BOOK t from to` (method `book`): minute `t` par `from` wala rider `to` jaana chahta hai. **Busy auto bhi book ho sakta hai**: wo pehle booked saare riders utaarne ke baad hi naye rider ki taraf chalta hai.

Auto apne aakhri drop (stop aur minute) par **free** hota hai, ya ride na ho to start stop aur minute `0` par. Pickup minute = `t` aur free minute me se baad wala, plus `from` tak drive. Pickup minute zyada se zyada `t + W` ho tabhi wo ride le sakta hai. Chuno:
1. sabse pehla pickup minute,
2. phir pehle wala free minute,
3. phir sabse chhota number.

Wo auto rider ko minute `pickup + ride` par utaarta hai (`ride` = `from` se `to` tak links); wahi naya free minute aur `to` free stop. Fare `10` per link. Lekin ride `S` se `1` wala link use kare (`from > to`) to har link `15` ka. Rider tak drive free hai. Fare turant auto ki kamai me judta hai. Accept rides ke number `1, 2, 3, ...`. Kamai **32 bits se badi** ho sakti hai.

Jawab `BOOKED ride auto fare pickup`. Errors isi order me: `BAD STOP` (`from` ya `to` `1..S` me nahi), `SAME STOP`, `NO AUTO` (koi auto nahi le sakta).

`WHERE t a` (method `where`): auto `a` ka free minute zyada se zyada `t` ho to `FREE stop`, warna `BUSY stop minute` (aakhri drop stop aur minute).

`EARN a` (method `earn`): `rides money`, auto `a` ki accept rides aur total fare.

`WHERE` aur `EARN` me `a` `1..K` me na ho to `NO SUCH AUTO`.
