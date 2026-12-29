Several buyer threads update two counters at once: the laddoo boxes in stock, and the **biggest bill** of the day. **Write two functions.**

- `bool takeIfEnough(Counter& stock, long long want)`: if `stock` holds at least `want`, take `want` away and return `true`. Otherwise change nothing and return `false`.
- `void raiseTo(Counter& best, long long value)`: make `best` the larger of its old value and `value`.

`Counter` works like `std::atomic<long long>`, with `load`, `store`, `fetch_sub`, `compare_exchange_weak` and `compare_exchange_strong`. The stock must never drop below zero, a buyer must not be turned away while enough boxes are left, and no bill may be lost. Do not use a mutex. The rest is written for you.
