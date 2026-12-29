Count the places in a string where a stencil fits with at most one wrong letter.

- The banner is a string `s` of small English letters.
- The stencil has `m` holes in a row. Hole `j` can draw any letter of the string `holes[j]`, and no other.
- Put hole `1` over position `p`, with the whole stencil on the banner. A hole **disagrees** if the letter under it is not one of its letters.
- Place `p` is **good** if **at most one** hole disagrees.

**Find how many places are good, and the first good place.** Positions are numbered from `1`.

Write the function `stencilPlaces(s, holes)` (in Python and C: `stencil_places`) that returns the two numbers.
