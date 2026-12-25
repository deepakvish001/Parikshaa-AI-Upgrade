A railway parcel office has a two-pan balance. It should have one weight of each size `1, 3, 9, 27, ...` kilograms, but some of them are lost.

A parcel is put on the left pan. Every weight that is still there may go on the right pan, on the left pan next to the parcel, or stay on the shelf. A parcel of `x` kg **can be weighed** if the two pans can be made equal. With no weight lost, every whole `x` can be weighed in exactly one way.

**For each parcel weight `w`, find the smallest `x ≥ w` that can be weighed with the weights that are left.** A lost weight is given by its exponent `e`: the weight `3^e` is lost.

Write the function `nextWeights(lost, w)` (in Python and C: `next_weights`), where `lost` holds the exponents and `w` the parcel weights.
