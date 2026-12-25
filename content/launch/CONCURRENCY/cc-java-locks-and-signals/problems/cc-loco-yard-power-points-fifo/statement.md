A loco yard has `k` power points. An electric loco needs `need` of them **at the same time** to run its test. Each loco is a thread of its own.

**Write the class `PowerYard`.**

- `PowerYard(int k)`
- `void use(int need, Runnable test) throws InterruptedException`: wait until the loco can take `need` points, run `test.run()` once while holding them, then give all of them back.

The rules of the yard:

- A waiting loco holds **no** point. It takes all `need` points together.
- First come, first served: a loco never gets points before a loco that asked earlier, even if it needs fewer.
- A test may fail by throwing a `RuntimeException`. The points must still come back, and the exception must reach the caller of `use`.
- Locos that can run together must run together.

The program around the class is written for you. It brings locos in and ends their tests one at a time. If a loco that should be testing never gets in, it prints `STUCK`.
