A potter has a row of bare pots. She wants each pot to end with the colour given by the string `s`. There are five colours, `a` to `e`.

One **coat** picks one colour and a stretch of neighbouring pots, and paints every pot in the stretch with that colour. A new coat fully covers the old colour. A coat of colour `a` costs `w[1]`, of `b` costs `w[2]`, and so on up to `e`. The price does not depend on how long the stretch is.

**Find the smallest total price of coats that leaves every pot with its wanted colour.**

Write the function `glazeCost(s, w)` (in Python and C: `glaze_cost`) that returns it.
