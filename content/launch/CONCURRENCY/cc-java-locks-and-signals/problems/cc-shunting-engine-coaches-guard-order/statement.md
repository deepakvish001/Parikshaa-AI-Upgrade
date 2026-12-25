A shunting yard makes up `t` trains, one after another. Train `i` is one engine, then `c[i]` coaches, then one guard van. A train may have no coach at all.

Three threads do the work. One thread only places engines, one only places coaches, one only places guard vans. They may start in any order.

**Write the class `Shunting`.**

- `Shunting(int[] coaches)`: `coaches[i]` is the number of coaches of train `i`.
- `void engine(Runnable place)`: called `t` times by the engine thread.
- `void coach(Runnable place)`: called once for every coach by the coach thread.
- `void guard(Runnable place)`: called `t` times by the guard thread.

All three methods `throws InterruptedException`. Each call must wait until it is its turn, then call `place.run()` exactly once. The trains come out in order: engine, all its coaches, guard van, then the next engine.

The program around the class is written for you. If the threads stay stuck, it prints `STUCK`.
