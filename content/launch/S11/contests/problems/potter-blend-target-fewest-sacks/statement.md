Kavita's pottery has `n` sacks of ready clay. Sack `i` holds clay with `x_i` units of sand and `y_i` units of ash in every kilogram.

She can take any positive amounts from any sacks and mix them. The blend then has the **weighted average** of the chosen sacks, for sand and for ash, with the amounts as weights. Every sack has as much clay as she needs, and amounts may be fractions.

A customer wants clay with exactly `X` units of sand and `Y` units of ash per kilogram.

**Find the smallest number of sacks that can make this exact blend, or `-1` if no choice of sacks can.**

Write the function `fewestSacks(xs, ys, X, Y)` (in Python and C: `fewest_sacks`) that returns this number. Two sacks may hold the same kind of clay.
