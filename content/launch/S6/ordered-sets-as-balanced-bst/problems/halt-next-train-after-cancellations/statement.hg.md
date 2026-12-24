Ek chhote railway halt par station master departure times ki list rakhta hai. Time din ka second hai, `0` se `86399` tak, aur yahi list har din chalti hai. Trains judti aur cancel hoti rehti hain, aur yatri agli train poochte rehte hain.

`q` requests hain, kram se:

- `add t`: second `t` wali train list me judti hai. Agar wo time pehle se hai to kuch nahi badalta.
- `cancel t`: second `t` wali train list se hat jaati hai. Agar wo list me nahi hai to kuch nahi badalta.
- `ask t`: ek yatri second `t` par aata hai.

**Har `ask` ke liye list ka pehla time batao jo `t` ya uske baad ho. Agar aaj koi train nahi bachi, to list ka sabse pehla time batao (kal ki pehli train). Agar list khaali hai to `-1`.** Shuru me list khaali hai.

Function `nextTrains(queries)` likho (Python aur C me: `next_trains`) jo `ask` requests ke jawab kram se lautaye.
