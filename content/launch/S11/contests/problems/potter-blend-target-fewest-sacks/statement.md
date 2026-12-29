There are `n` sacks of clay. Every kilogram of sack `i` holds `x_i` units of sand and `y_i` units of ash.

You may mix any positive amounts from any sacks; amounts may be fractions and every sack has enough clay. The blend has the **weighted average** of the chosen sacks, for sand and for ash, with the amounts as weights.

The wanted clay has exactly `X` units of sand and `Y` units of ash per kilogram.

**Find the smallest number of sacks that can make this exact blend, or `-1` if no choice of sacks can.**

Write the function `fewestSacks(xs, ys, X, Y)` (in Python and C: `fewest_sacks`) that returns this number. Two sacks may hold the same kind of clay.
