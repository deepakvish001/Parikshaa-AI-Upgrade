Train times ka set rakho aur har `ask` par agli train ka time batao.

Time din ka second hai, `0` se `86399` tak. Yahi list har din chalti hai. `q` requests hain, kram se:

- `add t`: second `t` wali train list me judti hai. Agar wo time pehle se hai to kuch nahi badalta.
- `cancel t`: second `t` wali train list se hat jaati hai. Agar wo list me nahi to kuch nahi badalta.
- `ask t`: ek yatri second `t` par aata hai.

**Har `ask` ke liye list ka pehla time batao jo `t` ya uske baad ho. Agar aaj koi train nahi bachi, to list ka sabse pehla time do (kal ki pehli train). List khaali ho to `-1`.** Shuru me list khaali hai.

Function `nextTrains(queries)` likho (Python aur C me: `next_trains`) jo `ask` requests ke jawab kram se lautaye.
