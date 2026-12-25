For Pongal, Meena keeps `n` fruit baskets in a row, where `n` is even. Basket `i` holds `a[i]` mangoes. The first basket faces the last one, the second faces the second last, and so on, so there are `n / 2` facing pairs.

In one change, Meena picks one basket and makes its number of mangoes any value from `1` to `m`.

**Find the fewest changes after which every facing pair has the same total.** Meena may choose that total freely.

Write the function `fewestChanges(a, m)` (in Python and C: `fewest_changes`) that returns the number of changes.
