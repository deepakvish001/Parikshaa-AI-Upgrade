Aisa points store design karo jisme ek operation se har maujooda member ko ek saath bonus mile.

Bonus us waqt ke har member ko milta hai. Baad me judne walon ko purane bonus nahi milte.

**Class `PointsBook` banao.**

- `join(id, points)` member `id` ko utne points ke saath jodta hai. `id` pehle se member ho to uske points badal jaate hain.
- `bonus(d)` har maujooda member ke points me `d` jodta hai.
- `get(id)` member ke points lautata hai, ya `-1` agar `id` member nahi.
- `leave(id)` member ko hatata hai aur uske points lautata hai, ya `-1` agar `id` member nahi.

Constructor kuch nahi leta. `join` aur `bonus` kuch nahi lautate. Program `get` aur `leave` ke jawab print karta hai.

C me functions `book_join`, `book_bonus`, `book_get`, `book_leave` hain.
