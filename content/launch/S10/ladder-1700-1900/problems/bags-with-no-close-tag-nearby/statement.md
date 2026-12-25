`n` bags lie on a luggage belt in a row. Bag `i` has the tag number `w[i]`. Two bags look alike when their tag numbers differ by **at most** `D`.

A porter picks the stretch of bags `l` to `r`. A bag of this stretch is **clear** if no other bag **of the same stretch** looks like it. Bags outside the stretch do not matter.

**For each of `q` stretches `l r`, find the number of clear bags.**

Write the function `countClear(w, D, queries)` (in Python and C: `count_clear`) that returns one number per stretch.
