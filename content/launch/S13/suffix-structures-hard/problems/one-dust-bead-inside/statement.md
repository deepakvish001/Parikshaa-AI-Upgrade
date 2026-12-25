A machine threads beads on a long strand. The string `s` of lowercase letters gives the types of all beads from left to right. The machine should thread copies of some small designs, but sometimes one bead of dust slips into a copy.

A design is a string `p`. A **dusty copy** of `p` is a place of `|p| + 1` consecutive beads in the strand from which you can take out **one bead that is not the first and not the last** so that the remaining beads, in order, are exactly `p`. The dust bead can have any type, also a type that is used in the design.

You get `q` designs. **For each design, count the places of its dusty copies.** A place is given by its first bead. A place counts once, even if you can take out different beads of it. Places may overlap.

Write the function `dustPlaces(s, designs)` (in Python and C: `dust_places`) that returns the counts in the order of the designs.
