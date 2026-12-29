`n` dost ek bench par row me baithte hain; dost `i` ki height `h_i` cm hai. **Sabko aise bithane ke tareeke gino ki har do padosiyon ki height me zyada se zyada `d` ka fark ho.**

- Ye row hai, circle nahi: dono sire wale padosi nahi.
- Dost **alag log** hain, chahe height same ho. Kisi seat par alag dost ho to do seatings alag hain.
- Theek `d` ka fark chalta hai. Koi seating na ho sake to `0` print karo.

Recursive function `countSeatings(h, d, used, last, placed)` likho (Python aur C me: `count_seatings`) jo seats left se right bhare:

- `used[i]`: dost `i` baitha hai ya nahi; `last`: pichhli seat wala dost (koi nahi to `−1`); `placed`: bhari hui seats;
- saari `n` seats bhar jaayein to 1 lautaao;
- warna har unused dost ko agli seat par try karo, **sirf** tab jab wo pehli seat ho ya `last` se height ka fark zyada se zyada `d` ho. Ye check **bithate waqt** karo, ant me nahi.

Zyada se zyada 11 dost aur 300000 friendly adhoori rows hain: bithate waqt check karna tez hai, sirf poori row check karna nahi.
