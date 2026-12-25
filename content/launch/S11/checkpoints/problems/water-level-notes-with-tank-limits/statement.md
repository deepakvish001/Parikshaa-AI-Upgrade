An aquarium has `n` tanks. The water level of a tank is a **whole number** of centimetres. In tank `i` it is at least `0` and at most `h[i]`, the height of the tank. Nobody knows the levels.

The keeper reads `q` notes one by one. A note `x y d` says: the level of tank `y` minus the level of tank `x` is exactly `d`.

A note is **accepted** if levels exist for all tanks, inside their limits, that satisfy this note and all notes accepted before it. Otherwise it is rejected and then ignored for ever.

**For each note print `0` if it is rejected. If it is accepted, print how many different levels tank `x` can still have**, using all notes accepted so far.

Write the function `checkNotes(h, notes)` (in Python and C: `check_notes`) that returns these `q` numbers.
