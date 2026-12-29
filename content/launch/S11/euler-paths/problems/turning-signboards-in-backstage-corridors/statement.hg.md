`n` doors aur `m` one-way corridors hain, number `1` se `m`. Har door par bahar jaane wale corridors ki ginti andar aane wale ke barabar hai. Door `1` se har door tak pahuncha ja sakta hai.

Har door ke signboard me uska ek outgoing corridor dikhaya jaata hai, shuru me **sabse chhote number** wala. Runner door `1` se chalta hai. Har move me wahi corridor leta hai jise maujooda door ka board dikha raha hai. **Phir board ghoom jaata hai** us door ke agle bade outgoing corridor par, aur sabse bade ke baad sabse chhote par.

`q` move numbers diye gaye hain. **Har number `t` ke liye batao ki move `t` me kaunsa corridor liya jaata hai.** Moves `1` se gine jaate hain.

Function `signboardWalk(n, corridors, times)` likho (Python aur C me: `signboard_walk`) jo `q` corridor numbers order me lautaye.
