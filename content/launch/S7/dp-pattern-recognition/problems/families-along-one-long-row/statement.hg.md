Shaadi ke hall me `1` se `n` tak numbered kursiyon ki ek kataar hai. `m` mehmaan ek tay kram me aate hain, aur unhe left se right usi kram me baithna hai. Mehmaan `i` family `family[i]` ka hai aur use kursi `want[i]` pasand hai.

Kram me aas-paas ke do mehmaanon ke liye niyam:
- same family: doosra **theek agli kursi** par baithta hai;
- alag family: un dono ke beech **kam se kam ek khaali kursi** rehti hai.

Kursi `c` par baithe mehmaan ko `|c − want[i]|` ki pareshani hoti hai.

**Sabse kam kul pareshani batao.** Kai mehmaan ek hi kursi chah sakte hain.

Function `seatGuests(n, family, want)` likho (Python aur C me: `seat_guests`). Mehmaanon ko bithana namumkin ho to `-1` lautao.
