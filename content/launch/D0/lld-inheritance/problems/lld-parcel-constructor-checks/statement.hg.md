**`Parcel` class aur uske children `FragileParcel` aur `ColdParcel` likho**, jinke constructor galat values ko refuse karte hain, parent ki jaanch pehle.

`Desk` interface diya hua hai. Uska method `nextNumber()` agla khaali parcel number deta hai. Desk program banata hai aur tumhe deta hai.

`Parcel(desk, weight)` do kaam isi kram mein karta hai:

1. `weight` `1` se `30` tak hona chahiye, warna parcel `weight` shabd ke saath refuse hota hai, aur koi number nahi liya jaata.
2. Wo desk se ek number leta hai aur rakhta hai.

Child pehle wo sab karta hai jo `Parcel` karta hai, phir apni jaanch:

- `FragileParcel(desk, weight, layers)`: `layers` kam se kam `2` hon, warna `layers` ke saath refuse.
- `ColdParcel(desk, weight, hours)`: `hours` `1` se `48` tak hon, warna `hours` ke saath refuse.

Yaani jis parcel ko sirf child ki jaanch refuse karti hai, usne **ek number kharch kar diya hai**, aur wo number phir kisi ko nahi milta. Dono values galat hon to shabd `weight` hai.

Refuse karne ke liye constructor se usi shabd ko message banakar throw karo: Python mein `ValueError`, Java mein `IllegalArgumentException`, C++ mein `invalid_argument`, JavaScript mein `Error`.

Har parcel ke do methods hain:

- `number()` uska number deta hai.
- `charge()` har kilogram ka `40` deta hai; fragile parcel har layer ka `15` jodta hai, cold wala har ghante ka `5`.

Program ka apna `GiftParcel` hai, tumhare `FragileParcel` ka child, jo tumhari jaanch ke baad ek aur jaanch karta hai.

Python mein desk ke method ka naam `next_number` hai.
