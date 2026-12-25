Parcels wait on a shelf at the post office, and the clerk is asked about their weights all day.

**Write the class `Shelf`** with four methods. `put(w)` places a parcel of weight `w`. `take(w)` removes **one** parcel of exactly weight `w` and returns `True`; if there is none it changes nothing and returns `False`. `between(low, high)` returns how many parcels weigh from `low` to `high`, **both included**. `lighter(w)` returns how many parcels weigh strictly less than `w`.

The program around the class is written for you. It keeps two shelves, one for each of the two rooms `0` and `1`.
