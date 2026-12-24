A newspaper agent has `n` tied bundles in a row. Bundle `i` holds `c` copies of one edition, given by its number `e`. He always hands out copies from the front: first all of bundle 1, then bundle 2, and so on. Delivery boys arrive one after another, and each asks for some copies.

**Write the class `NewsBundles`:** the constructor takes the counts and the editions, and `hand(x)` hands out the next `x` copies and returns the edition of the **last** copy handed out. If fewer than `x` copies are left, he hands out everything that is left and returns `-1`.

The program prints one answer for each request. In C, write `bundles_new` and `bundles_hand`.
