An informer tells the police about a gang's collector. `n` shops stand on a ring road, numbered `1` to `n`, and after shop `n` comes shop `1` again. At shop `i` the collector's bag changes by `money[i]`: a positive value is cash he picks up, a negative value is cash he must pay out.

He starts at some shop with an empty bag and goes forward, shop by shop. If the bag would drop **below zero** at a shop, he cannot pay, and the round ends there. That shop does not count. He also stops after one full round of `n` shops. A bag with exactly `0` is fine.

The police do not know where he starts. **For every starting shop, find how many shops he gets through.**

Write the function `stopsFromEach(n, money)` (in Python and C: `stops_from_each`) that returns these `n` counts, for starts `1, 2, ..., n`.
