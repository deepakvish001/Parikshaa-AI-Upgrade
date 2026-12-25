Ek station kiosk apne screen buttons seedhe methods se jodta hai, jaise `const press = kiosk.sell`, aur baad mein dabaata hai.

**Class `Kiosk` likho.** `new Kiosk(name, seats)` ke teen methods hain:

- `sell(k)`: agar `k` seats bachi hain to bechta hai aur `sold k left L` lautata hai; warna `only L left`.
- `refund(k)`: agar kam se kam `k` seats biki hain to wapas leta hai aur `back k left L` lautata hai; warna `only S sold`.
- `report()`: `name sold S left L` lautata hai.

Kiosk se utara hua method **hamesha usi kiosk ke liye chale**, chahe akela call ho ya `call` se kisi doosre kiosk par. Program mein `class Premium extends Kiosk` bhi hai, jo `sell(k)` ko `"VIP " + super.sell(k)` se override karti hai. Uske sell button par bhi `VIP` wala text aana chahiye.
