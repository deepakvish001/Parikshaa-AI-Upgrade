An aquarium has `n` tanks in one long row. Each tank is empty (`.`) or holds one kind of fish, written as a small letter.

A **walk** is any stretch of neighbouring tanks, from tank `l` to tank `r` with `l ≤ r`. On a walk the guide passes its tanks from left to right. He says one line at a tank with fish if it is the first tank with fish of this walk, or if its kind differs from the kind in the last tank with fish that he passed **on this walk**. At an empty tank he says nothing, and an empty tank does not make him forget the last kind.

**Find the total number of lines the guide says, added over all possible walks.**

Write the function `guideLines(tanks)` (in Python and C: `guide_lines`) that returns this total.
