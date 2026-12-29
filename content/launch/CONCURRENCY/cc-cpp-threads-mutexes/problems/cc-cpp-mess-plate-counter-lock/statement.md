`k` counter threads add plates to **one shared total**. The total lives in a `Store` with two calls: `int read()` gives the stored number, `void write(int v)` replaces it.

**Write the class `TokenCounter`.**

- `TokenCounter(Store& store)` keeps the store to use.
- `void add(int plates)` adds `plates` to the stored total. Many threads call it at once, and no plate may be lost.
- `int total()` returns the stored total.

Guard the store with the `Mutex` given to you. It works like `std::mutex` (`lock`, `unlock`), so `lock_guard<Mutex>` works with it.

The program around the class starts the `k` threads, joins them and prints `total()`.
