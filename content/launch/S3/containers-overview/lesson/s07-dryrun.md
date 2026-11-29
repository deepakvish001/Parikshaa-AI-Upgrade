Our own growable array, `MiniVec` (C++) or `MiniList` (Java), starts with capacity 1 and doubles whenever it is full. We push 10, 20, 30, 40, 50, 60 and print the size and capacity after each push, plus a line each time the block moves.

| Push | Full before it? | New capacity | Items copied |
|---|---|---|---|
| 10 | no | 1 | 0 |
| 20 | yes, at 1 | 2 | 1 |
| 30 | yes, at 2 | 4 | 2 |
| 40 | no | 4 | 0 |
| 50 | yes, at 4 | 8 | 4 |
| 60 | no | 8 | 0 |

6 pushes make 6 writes and 1 + 2 + 4 = 7 copies: 13 steps, about 2 per push. Push 100 items this way and the copies are 1 + 2 + … + 64 = 127, still under 2 per push. A real `vector` or `ArrayList` follows the same idea, with its own growth factor.
