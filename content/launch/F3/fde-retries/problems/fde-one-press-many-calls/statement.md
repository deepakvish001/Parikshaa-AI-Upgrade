Work out how many calls reach the courier after one button press, when every program on the way retries on its own.

A toy shop's clerk pressed "Book pickup" once, and the courier counted twenty-seven calls, most of them after the till had said "failed". Here the courier **never answers**.

**Write `one_press(layers)`.** `layers` lists the programs from the till down to the last one before the courier, each with `name`, `tries`, `timeout` and `wait` in seconds. The press at second 0 starts the first layer. Every layer works like this:

1. When it is called, it at once calls the next one below (the last layer calls the courier).
2. That call ends when the program below says "failed", or after `timeout` seconds, whichever comes first. A call to the courier always ends after the last layer's `timeout`.
3. After a call has ended, the layer waits `wait` seconds and calls again, until it has made `tries` calls.
4. When its last call has ended, it says "failed" to the one above at once, without another wait.

A program **does not notice that the one above has given up**. It uses up its own tries, even if the one above already calls it anew; both runs then work side by side.

**Return a dict:**

- `"calls"`: how many calls reach the courier in all;
- `"failed_at"`: the second at which the till (the first layer) says "failed";
- `"late"`: how many calls to the courier start at that second or later;
- `"most_open"`: the most calls open at the courier at the same time. A call that ends in the second in which another starts is not open together with it.
