Bhola paints a signboard with the text `s` of `n` small letters, placed in `n` boxes in a row.

He may carve **one** rubber stamp showing the first `L` letters of `s`. Carving costs `a` rupees for each letter on the stamp. He can then press it for free, as often as he likes, on any `L` neighbouring boxes where the text is exactly the stamp's text. Pressed places may overlap. Every box that no press covers must be painted by hand, at `b` rupees a box. He may also carve no stamp (`L = 0`) and paint everything.

**Find the smallest total cost, and the stamp length `L` that gives it.** If several lengths give the smallest cost, take the smallest length.

Write the function `cheapestStamp(s, a, b)` (in Python and C: `cheapest_stamp`) that returns the cost and `L`.
