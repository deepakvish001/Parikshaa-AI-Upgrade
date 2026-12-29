For each question, count the houses powered from pole `v` downwards after a storm of force `w`.

The `n` poles form a tree. Pole `1` is the transformer. Every other pole `i` hangs from a parent pole `p_i < i` by a line of strength `s_i`. Pole `i` supplies `h_i` houses.

A storm of force `w` breaks every line with `s_i < w`.

A generator at pole `v` powers it. Current flows only **downwards**, from a pole to its children, through unbroken lines.

**For each question `v, w`, return the houses of pole `v` and of every pole below it that is still joined to `v`.** Each question is a separate storm.

Write the function `poweredHouses(parent, strength, houses, vs, ws)` (in Python and C: `powered_houses`) that returns one count for each question.
