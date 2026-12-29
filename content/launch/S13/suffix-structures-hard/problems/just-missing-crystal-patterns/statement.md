**After each layer, find the total number of beads needed to model all just-missing strings.** There are `k` layer types, the first `k` lowercase letters. After `i` layers the crystal is `s[1..i]`.

A string **occurs** if consecutive layers have exactly its types in order. A non-empty string of the `k` letters is **just missing** if

- it does not occur, but
- every shorter non-empty string of consecutive letters of it does occur.

So a single letter not yet in the crystal is just missing too. One model per different string; length `x` needs `x` beads. Totals start from zero each time.

Write `missingBeads(k, s)` (in Python and C: `missing_beads`) that returns the `n` numbers in order.
