A museum has an old alarm wiring that will be thrown away. It has `n` junction boxes. Box `1` is the control panel. There are `n - 1` wires, and every box is connected to the panel through them.

Two night guards, Balwant and Salim, play a game with it. They take turns, and Balwant starts. In one turn a guard cuts one wire. All boxes and wires that are no longer connected to box `1` fall to the floor and leave the game. A guard who has no wire left to cut loses.

Both guards play as well as possible. **Count the wires that Balwant can cut in his first turn so that he is sure to win.**

Write the function `winningCuts(n, u, v)` (in Python and C: `winning_cuts`), where wire `i` joins boxes `u[i]` and `v[i]`.
