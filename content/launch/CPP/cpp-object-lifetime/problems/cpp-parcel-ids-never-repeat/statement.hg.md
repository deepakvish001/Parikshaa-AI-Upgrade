Class `Parcel` likho, jahan har object ko apna number `1`, `2`, `3`, ... mile jo **dobara kabhi use na ho**. Parcel ki copy ek naya parcel hai jiska **number naya** aur weight wahi.

Isme `Parcel(int weight)`, copy constructor, `int id() const`, `int weight() const`, aur static `Parcel::alive()` (abhi maujood parcels) aur `Parcel::made()` (ab tak diye numbers).

Program parcels ko `m` slots mein rakhta hai:
- `new s w`: slot `s` mein weight `w` ka naya parcel, id print.
- `copy a b`: slot `a` ke parcel ki copy slot `b` mein, copy ki id print.
- `drop s`: slot `s` ka parcel destroy karke `alive()` print.
- `peek s`: parcel ko **by value** ek function mein bhejo jo id, weight aur `alive()` print kare.
- `stats`: `alive()` aur `made()` print.

Khaali slot se parcel maangne ya bhare slot ko khaali maangne wali command `no` print karti hai.
