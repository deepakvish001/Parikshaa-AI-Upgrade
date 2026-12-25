A traffic control room looks after `n` signals. Each signal is red or green. The officer changes them with **cards**. A card has three different signals written on it. Each time it is used, exactly these three signals change: red becomes green and green becomes red. Any card on the desk may be used, as many times as you like, in any order.

The log of the room has `q` lines. Line `i` is written at minute `i`.

- `1 e a b c`: a card with the signals `a, b, c` comes to the desk. It works from now until minute `e`, minute `e` included. After that it is dead.
- `2 k s_1 ... s_k`: the officer has a wish: **exactly** these `k` signals must be changed at the end, and all others must be as before.

**For each wish, find the last minute at which it can still be done with the cards that have come so far.** All the card work for a wish happens within one minute, with cards that work at that minute. If it cannot be done even now, the answer is `0`. A wish is only a question: nothing is changed.

Write the function `lastMinutes(n, events)` (in Python and C: `last_minutes`) that returns the answers in order.
