Hand out copies from grouped bundles, several at a time, and report the edition of the last one.

There are `n` bundles in a row, numbered from 1. Bundle `i` holds `c` copies of one edition, given by its number `e`. Copies are always handed out from the front: first all of bundle 1, then bundle 2, and so on.

**Write the class `NewsBundles`:** the constructor takes the counts and the editions, and `hand(x)` hands out the next `x` copies and returns the edition of the **last** copy handed out. If fewer than `x` copies are left, it hands out everything that is left and returns `-1`.

The program prints one answer for each request. In C, write `bundles_new` and `bundles_hand`.
