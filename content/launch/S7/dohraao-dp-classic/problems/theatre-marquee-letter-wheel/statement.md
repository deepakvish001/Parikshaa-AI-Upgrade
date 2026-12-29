Change the string `a` into the string `b` at the smallest cost. Both are capital letters.

- **Turn** a letter tile. `A` to `Z` lie in a circle, so `Z` is one step from `A`. Every step, either way, costs `1` rupee.
- **Hang** a new tile with any letter, anywhere. It costs `K` rupees.
- **Take down** one tile. It costs `K` rupees.
- The letters that stay keep their order.

**Return the smallest cost to make the board read `b`.**

Write the function `cheapestBoard(K, a, b)` (in Python and C: `cheapest_board`) that returns this cost.
