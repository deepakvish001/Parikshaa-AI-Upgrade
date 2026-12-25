Hostel ki canteen parcel pack karti hai. Order mein kuch dishes hoti hain, aur har dish ke liye counter ko pata hai ki kitni plates maangi gayi (`need`) aur kitni ready hain (`have`). Dish tab poori hai jab `have` kam se kam `need` ho.

**Function `orderStatus(items)` likho.** `items` `{ need, have }` objects ka array hai. Ye string return karo:

- `"empty"` agar order mein koi dish nahi,
- `"full"` agar har dish poori hai,
- `"part"` agar kam se kam ek dish poori hai, par saari nahi,
- `"none"` agar koi dish poori nahi.
