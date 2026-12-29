Write a class that decides each second which calls go to a server, so that repeats cannot flood it.

**What the customer saw.** "At 11:02 the proof server had a hiccup of one minute. At 11:03 it was well again. But we got no proof until one o'clock, when I switched off all the counters." The server's log shows 31 calls for each card, because our program calls again every second. The server can finish `room` calls in one second; when more arrive, it finishes none in time.

So repeats must be **paid for from a purse, and only answered calls fill it**.

**Write the class `ProofDesk(price, full, tries)`.** The purse holds `full` coins at the start. The program calls `turn(new, answered, failed)` once each second. `new` is the list of cards that came in this second; `answered` and `failed` are the cards of your calls of the second before.

**Return the list of cards** to call the server for now, after these steps:

1. Each card in `answered` puts one coin into the purse, which never holds more than `full`.
2. A card in `failed` with `tries` calls already made is given up: append it to the list `self.given_up`. The others join the end of the waiting line, in the order of `failed`.
3. All of `new` go out, in their order. A first call costs nothing.
4. Then cards go out from the front of the waiting line, each for `price` coins, as long as the purse can pay.
5. If steps 3 and 4 send nothing at all and somebody waits, **the first in the line goes out for nothing**.

The program around your class plays the server and the clock.
