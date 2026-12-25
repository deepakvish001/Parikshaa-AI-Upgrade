A round tower garden is a grid of `r` rows and `c` columns, wrapped around a pillar: the last column touches the first. The top and bottom rows do **not** touch. A cell holds a plant `#`, bare soil `.` or a stone `X`.

A cell's neighbours are the 8 cells around it (fewer in the top and bottom rows). Once a week, **all cells change at the same moment**:

- soil gets a plant if exactly 3 neighbours have plants;
- a plant stays if 2, 3 or 4 neighbours have plants, else the cell becomes soil;
- a stone stays a stone and is not a plant.

**Write `grow(field, weeks)`.** `field` is an integer array with `0` soil, `1` plant, `2` stone. Return the array after `weeks` weeks. Loop over weeks and directions if you like, but not over cells.
