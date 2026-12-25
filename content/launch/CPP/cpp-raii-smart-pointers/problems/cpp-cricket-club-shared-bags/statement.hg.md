Ek cricket club mein kai members ek kit bag share kar sakte hain. Jab koi member bag share na kare, bag **turant** phenk diya jaata hai.

**Class `KitRoom` likho.** Program tumhe `struct Bag { int id; }` deta hai, jo `Bag(id)` se banta hai; `Bag::alive` maujood bags ginta hai. Tumhari class ye deti hai:

- `KitRoom(int n)`: members `1` se `n`, kisi ke paas bag nahi.
- `void buy(int m, int id)`: member `m` purana bag chhodta hai aur naye ka owner banta hai.
- `void join(int m, int other)`: `m` ab `other` wala wahi bag share karta hai. Agar `other` ke paas bag nahi, to `m` ke paas bhi nahi.
- `void leave(int m)`: ab `m` ke paas bag nahi.
- `long holders(int m) const`: `m` ka bag kitne members share karte hain, ya `0`.
- `int bagOf(int m) const`: us bag ki id, ya `-1`.
