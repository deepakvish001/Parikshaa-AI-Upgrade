**Write `grow(field, weeks)`.** `field` is an integer array of `r` rows and `c` columns with `0` soil (`.`), `1` plant (`#`), `2` stone (`X`). Return the array after `weeks` weeks.

The grid is wrapped around a pillar: the last column touches the first; the top and bottom rows do **not** touch. A cell's neighbours are the 8 cells around it (fewer in the top and bottom rows). Once a week **all cells change at the same moment**:

- soil gets a plant if exactly 3 neighbours have plants;
- a plant stays if 2, 3 or 4 neighbours have plants, else the cell becomes soil;
- a stone stays a stone and is not a plant.

Loop over weeks and directions if you like, but not over cells.
