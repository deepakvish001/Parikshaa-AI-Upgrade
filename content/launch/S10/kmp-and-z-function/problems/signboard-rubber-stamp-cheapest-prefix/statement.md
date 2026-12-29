Choose the length of a prefix stamp that paints the text `s` at the smallest total cost.

`s` has `n` small letters in `n` boxes in a row. You may carve **one** rubber stamp showing the first `L` letters of `s`. Carving costs `a` rupees for each letter on the stamp.

You can then press it for free, as often as you like, on any `L` neighbouring boxes where the text is exactly the stamp's text. Pressed places may overlap. Every box that no press covers must be painted by hand, at `b` rupees a box. You may also carve no stamp (`L = 0`) and paint everything.

**Return the smallest total cost and the `L` that gives it.** If several lengths give it, take the smallest.

Write the function `cheapestStamp(s, a, b)` (in Python and C: `cheapest_stamp`) that returns the cost and `L`.
