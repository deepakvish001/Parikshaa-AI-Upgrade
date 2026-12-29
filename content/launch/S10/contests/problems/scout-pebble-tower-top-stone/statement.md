For each part of a row of bits, find the single bit left after repeatedly XOR-ing neighbours.

- There are `n` pebbles in a row, each white (`0`) or black (`1`).
- For a part `l..r`, take those pebbles as the bottom floor of a tower.
- The floor above has one pebble less: each sits on two neighbours and is black **exactly when those two have different colours**.
- Keep building until a floor has one pebble: the top pebble. If `l = r`, it is pebble `l` itself.

You get `q` parts. The row never changes. **For every part, find the colour of the top pebble.**

Write the function `topStones(n, row, parts)` (in Python and C: `top_stones`) that returns the colours in order, as one string of `0` and `1`.
