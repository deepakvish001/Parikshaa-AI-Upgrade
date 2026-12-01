In the hostel mess, Ramesh bhaiya stacks the washed steel plates in a narrow wall rack. Plates go in from the top and come out from the top, so the plate put in last is the first one taken. The rack holds at most `cap` plates. Every plate has a number painted on it.

There are `q` commands, one per line:

- `put x`: put plate `x` on top. If the rack already holds `cap` plates, nothing changes and the answer is `FULL`. Otherwise the answer is `OK`.
- `take`: remove the top plate. The answer is its number, or `EMPTY` if the rack has no plates.
- `top`: look at the top plate without removing it. The answer is its number, or `EMPTY` if the rack has no plates.

**Run the commands in order and print the answer to each one on its own line.**

Build the rack yourself as a stack on an array: an array `a` of size `cap` and a count `sz` of the plates on it, so the top plate is `a[sz - 1]`. Write three functions:

- `pushPlate(x)` returns `true` if the plate went in and `false` if the rack is full;
- `popPlate()` removes the top plate and returns its number, or `-1` if the rack is empty;
- `topPlate()` returns the top plate's number without removing it, or `-1` if the rack is empty.

In Python and C the names are `push_plate`, `pop_plate` and `top_plate`. Plate numbers are at least 1, so `-1` can never be a real plate.
