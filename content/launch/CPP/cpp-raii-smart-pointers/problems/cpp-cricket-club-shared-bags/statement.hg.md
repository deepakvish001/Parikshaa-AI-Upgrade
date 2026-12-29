Class `KitRoom` likho, jahan kai members ek kit bag share kar sakte hain. Jab koi member share na kare to bag **turant** destroy ho.

Diya hua: `struct Bag { int id; }`, `Bag(id)` se banta hai; `Bag::alive` maujood bags ginta hai.

- `KitRoom(int n)`: members `1` se `n`, kisi ke paas bag nahi.
- `void buy(int m, int id)`: member `m` purana bag chhod kar naya leta hai.
- `void join(int m, int other)`: `m` ab `other` wala wahi bag share karta hai. `other` ke paas na ho to `m` ke paas bhi nahi.
- `void leave(int m)`: `m` ke paas ab bag nahi.
- `long holders(int m) const`: `m` ka bag kitne members share karte hain, ya `0`.
- `int bagOf(int m) const`: us bag ki id, ya `-1`.
