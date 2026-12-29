**Write `pack_bags(pins, k)`.** `pins` is an integer array, one pin code per parcel, in the order of arrival. Return two integer arrays: the pin codes that get a bag, in increasing order, and the bag number of every parcel, in arrival order.

- A pin code with **at least `k` parcels** gets a bag of its own.
- Bags are numbered `1, 2, 3, ...` in increasing order of pin code.
- All other parcels go into one loose sack, number `0`.
