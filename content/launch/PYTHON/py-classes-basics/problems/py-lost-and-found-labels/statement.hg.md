School office mein khoyi cheezon ka ek box hai. Har cheez ka ek `label`, us `room` ka number jahan wo mili, aur ek `count` hota hai. Office ko notice board ke liye ek friendly line chahiye aur apne register ke liye ek exact line.

**Class `LostItem` likho**, `LostItem(label, room, count)` ke saath, inhi naamon ke attributes, aur do special methods:

- `str(item)` deta hai `label x count (room R)`, is tarah likha: `water bottle x2 (room 14)`.
- `repr(item)` wo Python call deta hai jo ye item banati: `LostItem('water bottle', 14, 2)`. Label waise likha jaata hai jaise `repr` string likhta hai, isliye `'` wale label ko double quotes milte hain: `LostItem("ravi's cap", 3, 1)`.

Class ke aas paas ka program single items print karta hai, poore box ko list ki tarah print karta hai, aur kisi item ka `count` badhata hai. Dono forms mein hamesha abhi ki values dikhni chahiye.
