A power line is made of `n` sections in a row. Section `i` has strength `a_i`. A storm of force `w` kills every section with `a_i < w`.

A repair team goes to the sections `l` to `r` only. Dead sections that stand next to each other form one **dead stretch**, and one crew is needed for each stretch.

**For each question `l, r, w`, count the dead stretches among the sections `l` to `r` after a storm of force `w`.**

Each question is a separate storm: the line is whole again before the next one. Write the function `deadStretches(a, ls, rs, ws)` (in Python and C: `dead_stretches`) that returns one count for each question.
