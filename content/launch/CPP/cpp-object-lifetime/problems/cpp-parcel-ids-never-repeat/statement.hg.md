Post office har parcel object ko apna number deta hai: `1`, `2`, `3`, ... Ek number **dobara kabhi use nahi hota**, parcel khatam hone ke baad bhi. Parcel ki copy ek naya parcel hai, jiska **number naya** aur weight wahi hota hai.

**Class `Parcel` likho**, `Parcel(int weight)`, copy constructor, `int id() const`, `int weight() const`, aur do static functions ke saath: `Parcel::alive()`, abhi maujood parcels, aur `Parcel::made()`, ab tak baante gaye numbers.

Aas paas ka program parcels ko `m` slots mein rakhta hai:

- `new s w`: slot `s` mein weight `w` ka naya parcel rakho aur uska id print karo.
- `copy a b`: slot `a` ke parcel ki copy slot `b` mein rakho aur copy ka id print karo.
- `drop s`: slot `s` ka parcel destroy karo aur `alive()` print karo.
- `peek s`: parcel ko **value se** ek function ko do, jo uska id, weight aur `alive()` print karta hai.
- `stats`: `alive()` aur `made()` print karo.

Jis command ko khaali slot mein parcel chahiye, ya bhare slot ki jagah khaali slot chahiye, wo `no` print karti hai.
