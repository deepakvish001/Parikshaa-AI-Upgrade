**`SeatingChart` class ko general `Matrix` ke bina dobaara likho**, taaki har insaan ki sirf ek seat ho aur hall bahut bada ho sake.

Starter ka chart ek `Matrix` par khada hai jo transpose, fill aur rows swap bhi kar sakti hai. Usme har seat ka ek cell hai. Ab ye do wajah se nahi chalta. Jo doosri seat le use pehli chhodni hai. Aur naye halls mein `1000000` tak rows hain aur har row mein `1000000` tak places, jabki zyada se zyada `2000` log aate hain.

Program ko bas ye calls chahiye:

- `SeatingChart(rows, places)`: khaali hall. Rows aur row ke places `1` se gine jaate hain.
- `seat(name, row, place)` is kram mein dekhta hai:
  - `outside` jab hall mein aisi row ya place nahi hai.
  - `taken` jab wahan koi doosra baitha hai.
  - warna `name` ab wahan baithta hai, `name` ki purani seat khaali ho jaati hai, aur jawab `ok` hai. Ye tab bhi sach hai jab `name` pehle se theek wahin baitha ho.
- `outside` aur `taken` ke baad kuch nahi badla: `name` ki purani seat uske paas rehti hai.
- `placeOf(name)` text `row-place` return karta hai, jaise `2-3`, ya `none` jab `name` ki koi seat nahi hai.
- `leave(name)` seat khaali karta hai aur true return karta hai. `name` ki seat na ho to false return karta hai.
- `row(row)` is row ke naamon ki nayi list return karta hai, place `1` se shuru, khaali places ke bina. Khaali row ke liye, aur us row ke liye jo hall mein hai hi nahi, list khaali hai.

Program har list ko print karne ke baad khaali kar deta hai. Isse chart nahi badalna chahiye. Kai halls ek saath khule hain. Python mein method ka naam `place_of` hai.
