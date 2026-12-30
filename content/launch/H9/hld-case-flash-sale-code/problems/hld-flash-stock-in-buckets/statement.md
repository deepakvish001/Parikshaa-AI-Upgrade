**Write a class `Stock` that sells `total` lamps from `k` buckets, with holds that run out, so that no lamp is ever sold twice.**

A bucket is a database row with its own count of free lamps. One row can hand out only a few lamps in a second, so the stock is split.

The program makes one `Stock(total, k, keep, pace)`. The lamps are shared evenly over buckets 0 to `k - 1`; if some are left over, the lowest numbers get one more each. `now` is the time in whole seconds; it never goes back. A buyer is a whole number, and their own bucket is `buyer % k`. A buyer can buy one lamp only, but may ask again after a hold has ended.

**`hold(now, buyer)`** returns the first of these that is true:

1. `"again"`: the buyer has a hold now, or has paid.
2. `"sold out"`: all `total` lamps are paid for.
3. `"wait"`: no bucket has a free lamp.
4. `"busy"`: the buyer's own bucket has already handed out `pace` lamps in this second. Lamps moved to another bucket do not count, and lamps that came back do not lower this number.
5. `"held"`: the buyer's own bucket hands out one lamp. If it is empty, first take the bucket with the most free lamps (the lowest number among equals) and move half of its free lamps, rounded up, into the buyer's bucket for good.

A hold made at second `t` runs out at `t + keep`. From that second on it is gone and its lamp is free again in the buyer's own bucket, before any call of that second is answered.

**`pay(now, buyer)`** returns `"paid"` if the buyer has a hold: the lamp is sold for good. It returns `"again"` if the buyer has paid before, and `"no hold"` otherwise.

**`cancel(now, buyer)`** returns `"freed"` if the buyer has a hold: it ends, and the lamp is free again at once in the buyer's own bucket. Otherwise it returns `"no hold"`, also after paying.

**`free(now)`** returns the list of free lamps in each bucket, from bucket 0 to `k - 1`.

**In Java, C++ and JavaScript.**

- `free` returns an `int[]` in Java, a `vector<int>` in C++ and an array of numbers in JavaScript.
