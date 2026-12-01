Jaipur ki Class 10 ki Anjali ke `n` doston ka group farewell photo ke liye ek lambi bench par baith raha hai. Photographer ka ek niyam hai: photo tabhi achhi lagti hai jab **bagal-bagal** baithe har do doston ki height me **zyada se zyada** `d` centimetre ka farak ho. Dost `i` `h_i` centimetre lamba hai.

**Saare `n` doston ko ek line me bithane ke kitne tareeke hain taaki har do padosiyon ki height ka farak zyada se zyada `d` ho?**

- Dost ek **line** me baithte hain, mez ke charon taraf nahi: dono siron ke dost padosi nahi hain.
- Dost **alag log** hain, chahe do ki height same ho. Do tareeke alag hain agar kisi seat par alag dost baitha ho.
- Theek `d` ka farak allowed hai.
- Agar koi tareeka kaam nahi karta, to jawab `0` hai.

Ek recursive function `countSeatings(h, d, used, last, placed)` likho (Python aur C me: `count_seatings`) jo seats left se right bharta hai:

- `used[i]` batata hai ki dost `i` pehle se baitha hai ya nahi, `last` pichhli seat ka dost hai (`−1` agar abhi koi nahi baitha), aur `placed` bhari hui seats ki ginti hai;
- base case hai "saari `n` seats bhar gayi": ye ek tareeka hai, 1 lautao;
- warna agli seat me har unused dost try karo, par **sirf** tab jab seat pehli ho ya `last` ke saath height ka farak zyada se zyada `d` ho. Ise **dost ko bithate waqt** check karo, aakhir me nahi.

Zyada se zyada 11 dost hain, aur tests vaada karte hain ki zyada se zyada 300000 dostana adhoori lines hain (pehli kuch seats ki lines jahan ab tak har padosi jodi `d` ke andar hai): bithate waqt check karna tez hai, sirf poori lines check karna nahi.
