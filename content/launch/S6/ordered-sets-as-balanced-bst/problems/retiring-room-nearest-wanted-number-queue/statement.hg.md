`n` yatriyon ko aane ke kram me room do, aur batao har ek ko kab aur kaunsa room mila.

`m` rooms hain, numbers `1` se `m`, shuru me sab khaali. Yatri `i` minute `t_i` par aata hai, room `p_i` chahta hai aur `d_i` minute rukta hai.

- Yatriyon ko **sakhti se aane ke kram me** room milta hai.
- Room us pehle minute par milta hai, jo `t_i` se pehle na ho, jab pehle wale sabko room mil chuka ho aur kam se kam ek room khaali ho.
- Khaali rooms me se wo **`p_i` ke sabse paas number wala leta hai; do barabar paas hon to chhota number**.
- Jise minute `s` par room mila, wo minute `s + d_i` par chhodta hai, aur usi minute se room khaali hai.

**Har yatri ke liye minute aur room number batao.**

Function `giveRooms(m, guests)` likho (Python aur C me: `give_rooms`) jo har yatri ke liye ek pair lautaye.
