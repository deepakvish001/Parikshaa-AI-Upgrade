**Add the numbers of each mirrored pair, from the outside in, and print the sums.**

The numbers are in `n` boxes of a paper strip folded in half: box 1 meets the last box, box 2 the second-last, and so on. If `n` is **odd**, the middle box lands **on itself**, so it is **added to itself** (`9` gives `9 + 9 = 18`); this is the last number printed. So there are `(n + 1) / 2` sums, rounded down: `3` for `n = 5`, `2` for `n = 4`.

Write `mirrorPairSums(a)`. It returns a new array whose box `i` holds `a[i] + a[n - 1 - i]`, for every `i` from `0` to `(n - 1) / 2`. The numbers can be as big as `2000000000`, so a sum can exceed a 32-bit `int`. The surrounding program prints the array on one line with single spaces.
