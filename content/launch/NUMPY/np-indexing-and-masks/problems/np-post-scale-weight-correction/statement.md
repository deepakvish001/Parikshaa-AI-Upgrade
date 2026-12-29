**Write the function `correct(w, lo, hi, step)`.** `w` is a 1-D `int64` array of scale readings, `w[i]` for parcel `i`. Change `w` **itself** and return the number of parcels you changed, as an integer. Both rules are decided by the **original** readings:

- a reading **below** `lo` gets `step` added;
- a reading **above** `hi` gets `step` taken away.

Every parcel is corrected **at most once**, even if its new value falls under the other rule. The program prints that number and then `w`.
