**Change the class `RateCard` so that its slabs can be changed, and the fee, the printed table and the weight question always agree.**

A parcel counter charges by weight. Today the same slabs are written into `fee`, once more into `table` and once more into `heaviest`.

A slab `(upto, fee)` costs `fee` rupees for every parcel that weighs at most `upto` grams and more than the next smaller `upto`. The lightest slab begins at 1 gram.

- `RateCard()` starts with three slabs: `(500, 40)`, `(1000, 70)` and `(2000, 120)`.
- `setSlab(upto, fee)` is new. It adds a slab. If there is a slab with this `upto`, it gets the new fee.
- `dropSlab(upto)` is new. It removes the slab with this `upto` and returns true, or returns false when there is none. Its weights now belong to the next heavier slab, if there is one.
- `fee(weight)` returns the fee, or `-1` when the parcel is heavier than every slab allows.
- `table()` returns a list of texts, lightest first, each `from-upto:fee`, like `1-500:40`. **Neighbouring slabs with the same fee make one row.**
- `heaviest(money)` returns the greatest weight whose fee is at most `money`, or `0` when there is none. A heavier slab may be cheaper than a lighter one.

`table()` gives a new list each time. The program around your class empties the list it got, and the card must not notice. It also keeps several cards at once, and each card has its own slabs.

In Python the methods are `set_slab` and `drop_slab`.
