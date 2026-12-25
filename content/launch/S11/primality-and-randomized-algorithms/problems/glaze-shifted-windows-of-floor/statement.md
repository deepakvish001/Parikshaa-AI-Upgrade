A tile maker has a box pattern of `m` tiles. Each tile has a glaze number. A tile layer has a long row of `n` tiles.

The kiln can run hotter or colder. Then **every** glaze number of one batch moves by the same whole amount `d`: it can be positive, negative or zero.

A part of the row with `m` neighbouring tiles **matches** if, for some `d`, its tiles can be rearranged into the pattern with `d` added to every glaze number. The order of tiles does not matter, but the number of tiles of each glaze does.

**Count the matching parts of the row.** Different starting places are counted separately, and each part may use its own `d`.

Write the function `countShifted(pattern, row)` (in Python and C: `count_shifted`).
