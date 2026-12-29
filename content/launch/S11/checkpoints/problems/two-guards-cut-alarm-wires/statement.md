Count the wires Balwant can cut in his first turn so that he is sure to win.

- An alarm wiring has `n` junction boxes; box `1` is the control panel. There are `n - 1` wires, and every box is connected to the panel through them.
- Two guards take turns, Balwant first. A turn cuts one wire.
- All boxes and wires no longer connected to box `1` fall off and leave the game.
- A guard with no wire left to cut loses. Both play as well as possible.

Write the function `winningCuts(n, u, v)` (in Python and C: `winning_cuts`), where wire `i` joins boxes `u[i]` and `v[i]`. **Return the number of winning first cuts.**
