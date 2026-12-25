Hostel warden ke paas pichhle term ki list `old` hai aur changes ki sheet `changes`. Dono dictionaries hain: student ke naam se room number.

**Do functions likho.**

`merge_lists(old, changes)` ek **nayi** dictionary return karta hai, is term ki list. `old` ya `changes` ko mat badlo.
- `old` se shuru karo, usi order mein.
- `changes` wale naam ko naya room milta hai. Jo naam `old` mein tha uski jagah wahi rehti hai; naya naam ant mein jaata hai, `changes` ke order mein.
- `changes` mein room `0` ka matlab student chala gaya: naam result mein nahi hota. Agar naam `old` mein tha hi nahi, to kuch nahi hota.

`by_room(current)` ek dictionary return karta hai: room number se us room ke naamon ki list. Rooms us order mein hon jisme `current` padhte hue har room pehli baar mile, aur room ke naam `current` ke order mein.

Functions ke aas paas ka program likha hua hai. Wo dono results print karta hai.
