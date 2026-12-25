A row of `n` pillars stands on a tiled floor. Their heights are `1, 2, ..., n` in some order, each height used once.

A surveyor visited every pillar, but for pillar `i` he did not note its own height. He noted `b_i`, the height of the **taller of its neighbours**, pillars `i-1` and `i+1`. The first and the last pillar have one neighbour only, so there he noted that neighbour's height.

**Find a row of heights that gives exactly these notes, or say that there is none.** Any matching row is accepted.

Write the function `restoreHeights(b)` (in Python and C: `restore_heights`) that returns the heights from left to right, or an empty list (in C: `NULL`) if the notes are wrong.
