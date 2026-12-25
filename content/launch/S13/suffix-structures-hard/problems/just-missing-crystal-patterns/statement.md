Chemist Ira grows a crystal one layer at a time. Her laboratory has `k` types of layers, the first `k` lowercase letters. After the first `i` layers the crystal is the string `s[1..i]`.

A string **occurs** in the crystal if some consecutive layers have exactly these types in this order. A non-empty string of the `k` letters is **just missing** if

- it does not occur in the crystal, but
- every shorter non-empty string made of consecutive letters of it does occur.

So a single letter that the crystal does not have yet is just missing too, because it has no shorter part.

Ira builds one bead model of every different just-missing string. A string of length `x` needs `x` beads.

**After each layer, find how many beads she needs for all the models of that moment together.** She starts from zero each time: old models are not used again.

Write the function `missingBeads(k, s)` (in Python and C: `missing_beads`) that returns the `n` numbers in order.
