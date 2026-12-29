Find the total number of lines a guide says, added over all walks in an aquarium.

- `n` tanks stand in one row. Each tank is empty (`.`) or holds one kind of fish, written as a small letter.
- A **walk** is any stretch of neighbouring tanks from `l` to `r`, with `l ≤ r`. The guide passes them from left to right.
- At a tank with fish he says one line if it is the first tank with fish of this walk, or if its kind differs from the kind in the last tank with fish that he passed **on this walk**.
- At an empty tank he says nothing, and it does not make him forget the last kind.

Write the function `guideLines(tanks)` (in Python and C: `guide_lines`). **Return the total number of lines over all possible walks.**
