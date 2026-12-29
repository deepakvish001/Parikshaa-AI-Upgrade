Lost item class ko ek friendly text form aur ek exact text form do.

**Class `LostItem` likho**, `LostItem(label, room, count)` ke saath, inhi naamon ke attributes (`room` jahan cheez mili), aur do special methods:

- `str(item)` deta hai `label x count (room R)`, is tarah likha: `water bottle x2 (room 14)`.
- `repr(item)` wo Python call deta hai jo ye item banati: `LostItem('water bottle', 14, 2)`. Label waise likha jaata hai jaise `repr` string likhta hai, isliye `'` wale label ko double quotes milte hain: `LostItem("ravi's cap", 3, 1)`.

Class ke aas paas ka program single items print karta hai, poore box ko list ki tarah print karta hai, aur kisi item ka `count` badhata hai. Dono forms me hamesha abhi ki values dikhni chahiye.
