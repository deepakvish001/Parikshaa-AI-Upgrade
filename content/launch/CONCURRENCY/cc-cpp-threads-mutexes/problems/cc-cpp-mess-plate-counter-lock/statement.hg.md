Ek hostel mess mein `k` counters hain. Har counter ek thread hai, aur jab bhi wo kuch plates deta hai, unhe **ek shared total** mein jodta hai.

Total ek `Store` mein rehta hai jiske do calls hain: `int read()` stored number deta hai, `void write(int v)` use badal deta hai.

**Class `TokenCounter` likho.**

- `TokenCounter(Store& store)` use karne wala store yaad rakhta hai.
- `void add(int plates)` stored total mein `plates` jodta hai. Kai threads ise ek saath call karte hain, aur koi plate gum nahi honi chahiye.
- `int total()` stored total return karta hai.

Store ko diye gaye `Mutex` se guard karo. Wo `std::mutex` jaisa hai (`lock`, `unlock`), isliye uske saath `lock_guard<Mutex>` chalta hai.

Class ke aas paas ka program likha hua hai: wo `k` threads start karta hai, join karta hai aur `total()` print karta hai.
