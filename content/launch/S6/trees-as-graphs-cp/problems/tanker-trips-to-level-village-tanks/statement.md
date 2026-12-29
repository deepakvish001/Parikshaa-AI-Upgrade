Move water along a tree of village tanks so that every tank except tank `1` ends at balance `0`, with the fewest loaded metres.

- There are `n` tanks and `n - 1` roads. Tank `i` has `bal[i]`: positive means litres **extra**, negative means litres **short**.
- Tank `1` is next to the river headworks, which can supply or take away any amount at tank `1`.
- One **loaded trip** carries at most `cap` litres along one road of length `w` metres and costs `w` metres. Empty driving costs nothing.
- Water may be left in any tank on the way and picked up later.

**Return the fewest loaded metres.**

Write the function `tankerMetres(n, cap, bal, u, v, w)` (in Python and C: `tanker_metres`) that returns this number.
