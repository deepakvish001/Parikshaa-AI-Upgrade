For each question, count the groups of neighbouring dead sections between `l` and `r`.

A line has `n` sections in a row, and section `i` has strength `a_i`. A storm of force `w` kills every section with `a_i < w`.

Dead sections that stand next to each other form one **dead stretch**. A question `l, r, w` looks only at sections `l` to `r`.

**For each question, return the number of dead stretches among sections `l` to `r` after a storm of force `w`.**

Each question is a separate storm: the line is whole again before the next one. Write the function `deadStretches(a, ls, rs, ws)` (in Python and C: `dead_stretches`) that returns one count for each question.
