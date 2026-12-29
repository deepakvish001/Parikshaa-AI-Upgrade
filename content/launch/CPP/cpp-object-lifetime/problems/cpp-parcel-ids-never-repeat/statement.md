Write the class `Parcel`, where every object gets its own number `1`, `2`, `3`, ... that is **never used again**. A copy of a parcel is a new parcel with a **new number** and the same weight.

It has `Parcel(int weight)`, a copy constructor, `int id() const`, `int weight() const`, and static `Parcel::alive()` (parcels that exist now) and `Parcel::made()` (numbers handed out so far).

The program keeps parcels in `m` slots:
- `new s w`: put a new parcel of weight `w` in slot `s` and print its id.
- `copy a b`: copy the parcel in slot `a` into slot `b` and print the copy's id.
- `drop s`: destroy the parcel in slot `s` and print `alive()`.
- `peek s`: pass the parcel **by value** to a function that prints its id, weight and `alive()`.
- `stats`: print `alive()` and `made()`.

A command that needs a parcel in an empty slot, or an empty slot that is full, prints `no`.
