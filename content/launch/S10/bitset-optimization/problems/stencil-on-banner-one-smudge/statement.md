A sign shop has a long painted banner, a string `s` of small English letters. It also has an old metal stencil with `m` holes in a row. Hole `j` is bent, so it can draw any letter of the string `holes[j]`, and no other letter.

Put the stencil on the banner so that hole `1` is over position `p`, and the whole stencil is on the banner. A hole **disagrees** if the banner letter under it is not one of its letters. The place `p` is **good** if **at most one** hole disagrees.

**Find how many places are good, and the first good place.** Positions are numbered from `1`.

Write the function `stencilPlaces(s, holes)` (in Python and C: `stencil_places`) that returns the two numbers.
