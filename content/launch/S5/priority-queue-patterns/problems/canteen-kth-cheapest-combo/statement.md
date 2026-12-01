The college canteen in Pune has a new combo board. A combo is **one main dish and one drink**. There are `n` main dishes with prices `a[1..n]` and `m` drinks with prices `b[1..m]`, all in paise, and a combo costs `a[i] + b[j]`. Every pair of a main dish and a drink is a different combo, so there are `n · m` combos, even if some of them cost the same.

Riya is making a "budget list" for the notice board: all combos from the cheapest to the dearest. Combos with the same price stand next to each other, in any order. She only needs one number from that list today.

**Print the price of the `k`-th combo on the list**, where `k = 1` is the cheapest combo. Equal prices count separately: if two combos cost 35, they take two places on the list.

The menus are printed in the canteen's own order, not sorted by price.

Write the function `kthCheapest(a, b, k)` (in Python and C: `kth_cheapest`), which returns that price.

A price fits in a 32-bit `int`, but a combo can cost up to `3000000000` paise, which does not: use a 64-bit number (`long long` in C++ and C, `long` in Java).
