Paint a row of bare pots so that it matches a string, at the smallest total price.

Each pot must end with the colour given by the string `s`. There are five colours, `a` to `e`.

- One **coat** picks one colour and a stretch of neighbouring pots, and paints every pot in the stretch with that colour.
- A new coat fully covers the old colour.
- A coat of colour `a` costs `w[1]`, of `b` costs `w[2]`, and so on up to `e`. The price does not depend on how long the stretch is.

**Return the smallest total price of coats that leaves every pot with its wanted colour.**

Write the function `glazeCost(s, w)` (in Python and C: `glaze_cost`) that returns it.
