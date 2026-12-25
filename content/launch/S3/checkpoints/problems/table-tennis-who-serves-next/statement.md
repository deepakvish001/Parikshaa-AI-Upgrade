Aman (player `A`) and Bela (player `B`) play table tennis with their own rule. Aman serves first. While the game is normal, the serve moves to the other player after every `k` points played (points of both players counted together). Once **both** have at least `m` points, the serve moves after **every** point. `2m` is always a multiple of `k`, so at the score `m : m` a block of `k` points has just ended.

The score is now `a : b` (Aman has `a`, Bela has `b`). **Who serves the next point?** Answer `t` such scores.

Write the function `serverNext(k, m, a, b)` (in Python and C: `server_next`) that returns the letter `A` or `B`.
