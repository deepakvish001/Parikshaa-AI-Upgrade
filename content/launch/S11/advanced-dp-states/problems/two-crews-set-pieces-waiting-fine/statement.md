A theatre must build `n` set pieces. Piece `i` takes `t[i]` hours for the **senior crew** and exactly `2 · t[i]` hours for the **trainee crew**. Every hour that passes before piece `i` is ready costs the theatre `w[i]` rupees. So if the piece is ready at hour `F`, its fine is `w[i] · F`.

Both crews start at hour `0`. Each piece is built by one crew from start to end. A crew builds one piece at a time. You choose which crew builds each piece and in which order.

**Find the smallest possible total fine.**

Write the function `leastFine(n, t, w)` (in Python and C: `least_fine`) that returns it.
