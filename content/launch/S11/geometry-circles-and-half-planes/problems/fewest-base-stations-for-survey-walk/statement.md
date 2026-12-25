Surveyor Gopal walks along a new canal and fixes `n` pegs, one after another. Peg `i` is at the point `(x_i, y_i)`. He will carry radio base stations to the site, each with range `R`.

A station can be placed at **any point of the plane**, not only at a peg or a whole-number point. It serves a peg if their distance is at most `R`. For his log book, every station must serve a **consecutive** group of pegs, such as pegs 4, 5 and 6, and every peg must belong to exactly one group.

**Find the smallest number of stations he needs.**

Write the function `fewestStations(R, pegs)` (in Python and C: `fewest_stations`) that returns this number.
