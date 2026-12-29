A two-pan balance has one weight of each size `1, 3, 9, 27, ...` kg, except some that are lost. The parcel goes on the left pan; every weight still there may go on the right pan, beside the parcel on the left, or stay on the shelf. `x` kg **can be weighed** if the pans can be made equal. With no weight lost, every whole `x` can be weighed in exactly one way.

**For each parcel weight `w`, find the smallest `x ≥ w` that can be weighed with the weights left.** A lost weight is given by its exponent `e`: the weight `3^e` is lost.

Write the function `nextWeights(lost, w)` (in Python and C: `next_weights`), where `lost` holds the exponents and `w` the parcel weights.
