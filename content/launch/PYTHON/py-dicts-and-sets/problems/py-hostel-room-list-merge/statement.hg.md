Pichhle term ki room list aur changes ki sheet se is term ki list banao. Dono dictionaries hain: student ke naam se room number.

**Do functions likho.**

`merge_lists(old, changes)` ek **nayi** dictionary return karta hai. `old` ya `changes` ko mat badlo.
- `old` se shuru karo, usi order me.
- `changes` wale naam ko naya room milta hai. Jo naam `old` me tha uski jagah wahi rehti hai; naya naam ant me jaata hai, `changes` ke order me.
- `changes` me room `0` ka matlab student chala gaya: naam result me nahi hota. Agar naam `old` me tha hi nahi, to kuch nahi hota.

`by_room(current)` ek dictionary return karta hai: room number se us room ke naamon ki list. Rooms us order me hon jisme `current` padhte hue har room pehli baar mile, aur room ke naam `current` ke order me.

Functions ke aas paas ka program dono results print karta hai.
