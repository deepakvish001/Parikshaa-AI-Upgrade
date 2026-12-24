Fans in a stadium stand sit in `n` rows of `m` seats, and each holds a numbered card. The stand splits into rings: ring 1 is the outer border of the grid, ring 2 is the border of what is left inside it, and so on.

At each whistle every fan passes their card to the next seat along the same ring. In rings 1, 3, 5, ... cards move **clockwise**. In rings 2, 4, 6, ... they move **anticlockwise**. Clockwise means left to right on the top side of a ring.

**Print the grid of cards after `k` whistles.**

Write the function `turnCards(grid, k)` (in Python and C: `turn_cards`) that returns or updates the grid.
