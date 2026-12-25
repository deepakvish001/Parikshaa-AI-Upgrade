At camp, the scouts laid `n` pebbles in a row. Each pebble is white (`0`) or black (`1`).

The game builds a tower on a part of the row. Take the pebbles `l..r` as the bottom floor. The floor above has one pebble less: each of its pebbles sits on two neighbouring pebbles, and it is black **exactly when those two have different colours**. Build floor after floor in this way, until a floor has a single pebble. That is the top pebble. If `l = r`, the top pebble is pebble `l` itself.

The scout master names `q` parts of the row. The row itself never changes: after a tower, the pebbles are put back.

**For every part, find the colour of the top pebble.**

Write the function `topStones(n, row, parts)` (in Python and C: `top_stones`) that returns the colours in order, as one string of `0` and `1`.
