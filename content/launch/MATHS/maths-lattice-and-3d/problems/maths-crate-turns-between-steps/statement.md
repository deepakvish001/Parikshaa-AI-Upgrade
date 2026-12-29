The centre of a crate is `(0, 0, 0)`. A string `plan` of `n` turns is given; each turn is a quarter turn (90 degrees) of the whole crate about one of the three axes. A turn moves a point `(x, y, z)` like this:

- `X`: to `(x, -z, y)`
- `Y`: to `(z, y, -x)`
- `Z`: to `(-y, x, z)`

The small letters `x`, `y`, `z` are the **reverse** turns: each undoes its capital. The axes are fixed and do not turn with the crate.

For each of `q` questions `l r x y z`, a fresh crate has a bolt at `(x, y, z)` and only the turns `l, l+1, ..., r` are done, in that order. **Where is the bolt at the end?** Turns are numbered from 1. Questions do not change the plan.

Write the function `finalSpots(plan, queries)` (in Python and C: `final_spots`) that returns the final point for every question.
