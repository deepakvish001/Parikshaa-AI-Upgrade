A post office scale is faulty for very light and very heavy parcels. `w[i]` is the reading of parcel `i`. The clerk corrects the list with two rules, both decided by the **original** readings:

- a reading **below** `lo` gets `step` added;
- a reading **above** `hi` gets `step` taken away.

Every parcel is corrected **at most once**, even if its new value falls under the other rule.

**Write the function `correct(w, lo, hi, step)`**. `w` is a 1-D `int64` array. Change `w` **itself** and return the number of parcels you changed, as an integer. The program prints that number and then `w`.
