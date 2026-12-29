**Class `OrderQueue` likho**, order slips ki queue, **sabse purani pehle**. Iske saare functions ek saath kai threads call kar sakte hain.

- `void push(int slip)` slip peeche daalta hai.
- `int pop()` aage wali slip hata kar return karta hai. Queue khaali ho to slip aane tak sota hai.
- `bool tryPop(int& slip)` kabhi wait nahi karta: aage wali slip `slip` mein le kar `true`, ya queue khaali ho to `false`.

`std::mutex` use karo, aur `std::condition_variable` ki jagah `CondVar` (wahi `wait`, `notify_one`, `notify_all`).

Bahar ka program likha hua hai. Pehle wo input ke hisaab se ek thread se functions chalata hai. Phir `c` cooks **khaali** queue par shuru hote hain, aur soya cook bina kuch aaye bhi jaag sakta hai. Uske baad hi counter nayi slips push karta hai.
