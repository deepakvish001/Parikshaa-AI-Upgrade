**Print a grid of numbered cards after `k` whistles.** The grid has `n` rows of `m` seats, one card per seat.

The grid splits into rings: ring 1 is the outer border, ring 2 is the border of what is left inside it, and so on.

At each whistle every card moves to the next seat along the same ring:

- in rings 1, 3, 5, ... cards move **clockwise**;
- in rings 2, 4, 6, ... they move **anticlockwise**.

Clockwise means left to right on the top side of a ring.

Write the function `turnCards(grid, k)` (in Python and C: `turn_cards`) that returns or updates the grid.
