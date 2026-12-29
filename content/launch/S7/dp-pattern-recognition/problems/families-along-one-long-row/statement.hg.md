Guests ko unke order me kursiyon par aise bithao ki pasand wali kursi se doori sabse kam ho.

`1` se `n` tak numbered kursiyan hain aur `m` guests ek tay order me, jinhe left se right usi order me baithna hai. Guest `i` family `family[i]` ka hai aur use kursi `want[i]` pasand hai.

Order me aas-paas ke do guests ke liye:
- same family: doosra **theek agli kursi** par baithta hai;
- alag family: un dono ke beech **kam se kam ek khaali kursi** rehti hai.

Kursi `c` par baithe guest ko `|c − want[i]|` ki pareshani hoti hai. Kai guests ek hi kursi chah sakte hain.

**Sabse kam kul pareshani return karo.** Guests ko bithana namumkin ho to `-1` lautao.

Function `seatGuests(n, family, want)` likho (Python aur C me: `seat_guests`).
