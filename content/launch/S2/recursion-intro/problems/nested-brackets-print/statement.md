You get `t` depths. **For each depth `d`, print `d` opening brackets followed by `d` closing brackets, on one line.** Write one pair `( )` for each level, one inside the other: depth 1 is `()`, depth 2 is `(())`, depth 3 is `((()))`. For `d = 0`, print an **empty line**.

Write it as a recursive function `brackets(d)` that returns the string:

- the base case is `d = 0`: it returns the empty string;
- otherwise it returns `"(" + brackets(d − 1) + ")"`: one more box around the smaller packing.
