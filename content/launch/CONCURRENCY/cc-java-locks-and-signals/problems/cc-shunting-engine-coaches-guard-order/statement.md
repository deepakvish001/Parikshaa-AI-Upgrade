**Write the class `Shunting`** so that three threads print `t` trains in order. Train `i` is one engine, then `c[i]` coaches, then one guard van; a train may have no coach. One thread only places engines, one only coaches, one only guard vans, and they may start in any order.

- `Shunting(int[] coaches)`: `coaches[i]` is the number of coaches of train `i`.
- `void engine(Runnable place)`: called `t` times by the engine thread.
- `void coach(Runnable place)`: called once for every coach by the coach thread.
- `void guard(Runnable place)`: called `t` times by the guard thread.

All three methods `throws InterruptedException`. Each call must wait until it is its turn, then call `place.run()` exactly once. The trains come out in order: engine, all its coaches, guard van, then the next engine.

The program around the class is written for you. If the threads stay stuck, it prints `STUCK`.
