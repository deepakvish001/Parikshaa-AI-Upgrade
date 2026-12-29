Kai buyer threads ek saath do counters badalte hain: stock ke laddoo boxes, aur din ka **sabse bada bill**. **Do functions likho.**

- `bool takeIfEnough(Counter& stock, long long want)`: `stock` mein kam se kam `want` ho to `want` ghatao aur `true` return karo. Warna kuch mat badlo aur `false`.
- `void raiseTo(Counter& best, long long value)`: `best` ko purani value aur `value` mein se badi wali banao.

`Counter` `std::atomic<long long>` jaisa hai, `load`, `store`, `fetch_sub`, `compare_exchange_weak` aur `compare_exchange_strong` ke saath. Stock kabhi zero se neeche na jaaye, boxes bache hon to buyer ko lautana nahi, aur koi bill na khoye. Mutex mat lagao. Baaki likha hua hai.
