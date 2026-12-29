For each range, count the bags whose tag is not close to any other tag in that range.

There are `n` bags in a row, and bag `i` has the tag number `w[i]`. Two bags look alike when their tags differ by **at most** `D`.

A query `l r` takes the bags `l` to `r`. A bag of this range is **clear** if no other bag **of the same range** looks like it. Bags outside the range do not matter.

**For each of `q` ranges, return the number of clear bags.**

Write the function `countClear(w, D, queries)` (in Python and C: `count_clear`).
