Ek delta me `n` sluice junctions naharon ke tree se jude hain. Junction `1` headworks hai. Junction `i` se junction `parent[i]` tak upar jaane wali nahar `length[i]` metre lambi hai.

Ek **repair order** do junctions `a` aur `b` ke beech ke raaste ki har nahar band kar deta hai. Orders ko jis kram me diya jaata hai usi me 1, 2, 3, ... number milte hain. Nahar **tab tak band rehti hai jab tak kam se kam ek khula order use cover karta hai**. Events ko kram se process karo:

- `1 a b`: `a` se `b` ke raaste ke liye naya repair order.
- `2 t`: order number `t` ka kaam khatam, to wo order ab khula nahi.

**Har event ke baad band naharon ki kul lambai print karo.**

Function `closedLength(n, parent, length, events)` likho (Python aur C me: `closed_length`) jo ye totals lautaye.
