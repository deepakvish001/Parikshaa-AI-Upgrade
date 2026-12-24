A theatre has a board that shows the name of the current play, as a string `a` of capital letters. Tonight it must show the string `b`.

The man on the ladder can do three things:

- **Turn** one letter tile. Each tile is a wheel with `A` to `Z` in a circle, so `Z` is one step from `A`. Every step, forward or back, costs `1` rupee.
- **Hang** a new tile with any letter, anywhere. It costs `K` rupees.
- **Take down** one tile. It costs `K` rupees.

The letters that stay keep their order.

**Find the smallest cost to make the board read `b`.**

Write the function `cheapestBoard(K, a, b)` (in Python and C: `cheapest_board`) that returns this cost.
