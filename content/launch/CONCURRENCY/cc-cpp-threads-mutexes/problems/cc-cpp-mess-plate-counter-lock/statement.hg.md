`k` counter threads **ek shared total** mein plates jodte hain. Total ek `Store` mein hai jiske do calls hain: `int read()` stored number deta hai, `void write(int v)` use badal deta hai.

**Class `TokenCounter` likho.**

- `TokenCounter(Store& store)` store yaad rakhta hai.
- `void add(int plates)` stored total mein `plates` jodta hai. Kai threads ise ek saath call karte hain, aur koi plate gum na ho.
- `int total()` stored total return karta hai.

Store ko diye gaye `Mutex` se guard karo. Wo `std::mutex` jaisa hai (`lock`, `unlock`), isliye `lock_guard<Mutex>` chalta hai.

Bahar ka program `k` threads start karta hai, join karta hai aur `total()` print karta hai.
