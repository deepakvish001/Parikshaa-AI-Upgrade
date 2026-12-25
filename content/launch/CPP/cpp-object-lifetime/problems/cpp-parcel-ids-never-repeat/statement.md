A post office gives every parcel object its own number: `1`, `2`, `3`, ... A number is **never used again**, even after its parcel is gone. A copy of a parcel is a new parcel with a **new number** and the same weight.

**Write the class `Parcel`** with `Parcel(int weight)`, a copy constructor, `int id() const`, `int weight() const`, and two static functions: `Parcel::alive()`, the parcels that exist now, and `Parcel::made()`, the numbers handed out so far.

The program around it keeps parcels in `m` slots:

- `new s w`: put a new parcel of weight `w` in slot `s` and print its id.
- `copy a b`: put a copy of the parcel in slot `a` into slot `b` and print the copy's id.
- `drop s`: destroy the parcel in slot `s` and print `alive()`.
- `peek s`: pass the parcel **by value** to a function that prints its id, weight and `alive()`.
- `stats`: print `alive()` and `made()`.

A command that needs a parcel in an empty slot, or needs an empty slot that is full, prints `no`.
