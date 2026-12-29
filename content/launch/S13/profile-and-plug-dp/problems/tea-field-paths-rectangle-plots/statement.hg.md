**Khet ko rectangles me kaatne wale path pieces ki sabse badi total value batao.** Khet me kyaariyon ki `n` rows aur `m` columns hain. Side share karne wali do kyaariyon ke beech ek path **piece** bana sakte ho, jiski value negative bhi ho sakti hai.

Bane pieces khet ko **plots** me kaatte hain: bina piece paar kiye side se side pahunchne wali kyaariyan. Khet ka kinaara hamesha band rakhta hai.

- Har plot poora rectangle ho.
- Har bane piece ke dono taraf alag plots hon.

Kuch na banana bhi chalta hai: ek plot, total `0`.

`bestPaths(n, m, side, below)` likho (Python aur C me: `best_paths`) jo ye total lautaye. `side[i][j]` row `i` ki kyaari `j` aur `j + 1` ke beech ke piece ki value, `below[i][j]` row `i` aur row `i + 1` ki kyaari `j` ke beech ki (sab `0` se).
