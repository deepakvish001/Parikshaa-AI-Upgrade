For Raksha Bandhan, Nisha packs a small gift for her brother inside boxes: the gift goes into a box, that box goes into a bigger box, and so on. With `d` boxes, the packing has **depth `d`**. She writes the packing as brackets, one pair `( )` for each box, **one inside the other**: depth 1 is `()`, depth 2 is `(())`, depth 3 is `((()))`.

You get `t` depths. **For each depth `d`, print `d` opening brackets followed by `d` closing brackets, on one line.** For `d = 0` (no box at all), print an **empty line**.

Write it as a recursive function `brackets(d)` that returns the string:

- the base case is `d = 0`: it returns the empty string;
- otherwise it returns `"(" + brackets(d − 1) + ")"`: one more box around the smaller packing.
