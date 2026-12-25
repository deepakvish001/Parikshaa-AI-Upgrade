Ek mithai ki dukaan ek number mein stock ke laddoo boxes rakhti hai, aur doosre mein din ka **sabse bada bill**. Kai buyers, har ek ek thread, ek hi pal mein counter par pahunchte hain.

**Do functions likho.**

- `bool takeIfEnough(Counter& stock, long long want)`: agar `stock` mein kam se kam `want` hai, to `want` ghatao aur `true` return karo. Warna kuch mat badlo aur `false` return karo.
- `void raiseTo(Counter& best, long long value)`: `best` ko uski purani value aur `value` mein se badi wali bana do.

`Counter` `std::atomic<long long>` jaisa chalta hai, `load`, `store`, `fetch_sub`, `compare_exchange_weak` aur `compare_exchange_strong` ke saath. Stock kabhi zero se neeche nahi jaana chahiye, boxes bache hon to buyer ko lautana nahi hai, aur koi bill khona nahi chahiye. Mutex mat lagao. Baaki likha hua hai.
