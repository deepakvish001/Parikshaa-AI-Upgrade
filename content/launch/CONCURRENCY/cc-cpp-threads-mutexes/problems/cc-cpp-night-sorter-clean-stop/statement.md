A mail room at a railway station has `k` sorters who work at night. Letters are posted into one queue, and any free sorter takes the next one. In the morning the room must close **without losing a letter**.

**Write the class `Sorter`.**
- `Sorter(int k, std::function<void(int)> handle)` starts `k` worker threads. A worker takes a letter from the queue and calls `handle(letter)`.
- `bool post(int letter)` puts a letter in the queue and returns `true`. After `shutdown` it returns `false` and ignores the letter.
- `void shutdown()` lets the workers finish every queued letter, and returns only when all workers have ended. A second call does nothing.
- The destructor calls `shutdown`.

`handle` may be slow, so `k` sorters must be able to work at the same time. The program prints, for each night: the letters handled when `shutdown` returned, their sum, the most letters handled at once, and what a late `post` returned. If the room never closes, it prints `STUCK`.
