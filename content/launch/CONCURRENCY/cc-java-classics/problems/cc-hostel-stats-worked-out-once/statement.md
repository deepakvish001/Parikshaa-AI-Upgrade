**Write the class `StatsCache`**, made with `new StatsCache(slow)`, where `slow` is an `IntToLongFunction`. Its method `long get(int key)` returns `slow.applyAsLong(key)`, and many threads call it together. `slow` is **slow**, and the result for a key never changes.

- `slow` is called **at most once** for each key, ever, even when many threads ask at once. The others wait for that one result.
- While one key is being worked out, a call for **any other key** must not wait for it, whether that key is new or already known.
- This holds for **every** pair of keys, however the numbers look.

The program around the class is written for you. In each round it starts all the requests together, and its `slow` does not answer until every new key of the round is being worked out.
