Two post offices write parcel numbers in different ways. A number written in **base** `a` uses the digits worth `0` to `a − 1`, and each place is worth `a` times the place on its right. So `2F` in base `16` means `2 × 16 + 15 = 47`. Digits worth `10` to `35` are written as the letters `A` to `Z`.

**You get a parcel code written in base `a`. Write the same number in base `b`.** Use capital letters, and write no extra zeros in front. The number zero is written as `0`.

Write the function `changeBase(code, a, b)` (in Python and C: `change_base`) that returns the new code. There are `q` parcels, and each one is answered on its own.
