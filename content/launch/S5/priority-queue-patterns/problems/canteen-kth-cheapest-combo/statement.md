There are `n` main dishes with prices `a[1..n]` and `m` drinks with prices `b[1..m]`, in paise, in no particular order. A combo is one dish and one drink and costs `a[i] + b[j]`. All `n · m` pairs are different combos, even at equal prices.

List all combos from cheapest to dearest. **Print the price of the `k`-th combo** (`k = 1` is the cheapest). Equal prices count separately: if two combos cost 35, they take two places.

Write the function `kthCheapest(a, b, k)` (in Python and C: `kth_cheapest`), which returns that price.

A price fits in a 32-bit `int`, but a combo can cost up to `3000000000` paise: use a 64-bit number (`long long` in C++ and C, `long` in Java).
