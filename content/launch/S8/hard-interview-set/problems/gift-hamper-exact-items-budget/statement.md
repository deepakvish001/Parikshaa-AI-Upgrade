**Count the sets of exactly `k` gifts whose total price is at least `lo` and at most `hi`.**

- There are `n` different gifts. Gift `i` costs `price[i]` rupees.
- Such a set is called a **hamper**. Each gift is used at most once in it.
- Two hampers are different if some gift is in one and not in the other, even when their totals are equal.

Write the function `countHampers(price, k, lo, hi)` (in Python and C: `count_hampers`).
