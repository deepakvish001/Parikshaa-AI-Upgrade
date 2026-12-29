`n` junctions naharon ka ek tree banate hain. Junction `1` headworks hai. Junction `i` se `parent[i]` tak upar jaane wali nahar `length[i]` metre lambi hai.

**Repair order** junctions `a` aur `b` ke beech ke raaste ki har nahar band kar deta hai. Orders ko diye jaane ke kram me 1, 2, 3, ... number milte hain. Nahar **tab tak band rehti hai jab tak kam se kam ek khula order use cover karta hai**. Events kram se aate hain:

- `1 a b`: `a` se `b` ke raaste ka naya repair order.
- `2 t`: order number `t` khatam, to wo ab khula nahi.

**Har event ke baad band naharon ki kul lambai print karo.**

Function `closedLength(n, parent, length, events)` likho (Python aur C me: `closed_length`) jo ye totals lautaye.
