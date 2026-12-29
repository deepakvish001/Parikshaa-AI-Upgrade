A toy shop's clerk pressed "Book pickup" once. The courier's desk counted 27 calls, and most of them came after the till had already said "failed". Nobody had done anything wild: the till, our connector and the shop's network box each "try three times, to be safe". Before anybody changes a setting, the customer wants to see on paper what one press does when the courier **never answers**.

**Write `one_press(layers)`.** `layers` lists the programs from the till down to the last one before the courier, each with `name`, `tries`, `timeout` and `wait` in seconds. The press at second 0 starts the first layer. Every layer works in the same way:

1. When it is called, it at once calls the next one below (the last layer calls the courier).
2. That call ends when the program below says "failed", or after `timeout` seconds, whichever comes first. The courier never says anything, so a call to it always ends after the last layer's `timeout`.
3. After a call has ended, the layer waits `wait` seconds and calls again, until it has made `tries` calls.
4. When its last call has ended, it says "failed" to the one above at once, without another wait.

A program **does not notice that the one above has given up**. It goes on until its own tries are used up, while the one above may already call it anew; both runs then work side by side.

Return a dict:

- `"calls"`: how many calls reach the courier in all;
- `"failed_at"`: the second at which the till (the first layer) says "failed" to the clerk;
- `"late"`: how many calls to the courier start at that second or later;
- `"most_open"`: the most calls that are open at the courier at the same time. A call that ends in the same second as another one starts is not open together with it.
