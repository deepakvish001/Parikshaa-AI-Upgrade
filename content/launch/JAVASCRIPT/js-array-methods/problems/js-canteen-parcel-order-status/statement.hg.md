**Function `orderStatus(items)` likho** jo bataye ki parcel order kitna ready hai.

`items` `{ need, have }` objects ka array hai: ek dish ki maangi gayi aur ready plates. Dish tab poori hai jab `have` kam se kam `need` ho.

Ye string return karo:

- `"empty"` agar order mein koi dish nahi,
- `"full"` agar har dish poori hai,
- `"part"` agar kam se kam ek dish poori hai, par saari nahi,
- `"none"` agar koi dish poori nahi.
