Ek railway junction par `m` retiring rooms ek line me hain, numbers `1` se `m`. Shuru me sab khaali hain. `n` yatri desk par aate hain, aane ke kram me. Yatri `i` minute `t_i` par aata hai, room `p_i` chahta hai, aur `d_i` minute rukega.

Yatriyon ko **sakhti se aane ke kram me** room milta hai: pehle aaye kisi se pehle kisi ko room nahi milta. Yatri ko room us pehle minute par milta hai, jo `t_i` se pehle na ho, jab usse pehle wale sabko room mil chuka ho aur kam se kam ek room khaali ho. Khaali rooms me se wo **`p_i` ke sabse paas number wala room leta hai; do barabar paas hon to chhota number**.

Jise minute `s` par room milta hai wo minute `s + d_i` par chhodta hai, aur usi minute se room doosre ke liye khaali hai.

**Har yatri ke liye batao ki use kis minute par room mila aur room number.**

Function `giveRooms(m, guests)` likho (Python aur C me: `give_rooms`) jo har yatri ke liye ek pair lautaye.
