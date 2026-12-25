In a railway goods shed, a crane holds a big crate. The centre of the crate is the point `(0, 0, 0)`. The crane has a written plan: a string `plan` of `n` turns. Each turn is a quarter turn (90 degrees) of the whole crate about one of the three axes through the centre.

A turn moves a point `(x, y, z)` of the crate like this. `X`: to `(x, -z, y)`. `Y`: to `(z, y, -x)`. `Z`: to `(-y, x, z)`. The small letters `x`, `y`, `z` are the **reverse** turns: each one undoes its capital. The axes are fixed to the shed and do not turn with the crate.

You get `q` questions `l r x y z`. Take a fresh crate with a bolt at `(x, y, z)` and do only the turns `l, l+1, ..., r` of the plan, in that order. **Where is the bolt at the end?** The turns are numbered from 1. Questions do not change the plan.

Write the function `finalSpots(plan, queries)` (in Python and C: `final_spots`) that returns the final point for every question.
