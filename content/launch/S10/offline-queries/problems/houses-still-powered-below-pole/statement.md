A feeder is a tree of `n` poles. Pole `1` is the transformer. Every other pole `i` hangs from a parent pole `p_i < i` by a line of strength `s_i`. Pole `i` supplies `h_i` houses.

A storm of force `w` breaks every line with `s_i < w`.

A lineman stands at pole `v` with a portable generator and powers it. Current flows only **downwards**, from a pole to its children, through lines that did not break.

**For each question `v, w`, count the houses that get power: those of pole `v` and of every pole below it that is still joined to `v`.**

Each question is a separate storm. Write the function `poweredHouses(parent, strength, houses, vs, ws)` (in Python and C: `powered_houses`) that returns one count for each question.
