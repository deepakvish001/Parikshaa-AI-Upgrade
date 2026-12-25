Ek railway line par `k` signal cabins hain, number `0` se `k-1`. Har cabin ka apna thread hai. Turns `1` se `m` order mein bajte hain, aur turn **jaata aur lautta** hai: cabins `0, 1, ..., k-1, k-2, ..., 1, 0, 1, ...`. Disha badalne par kinaare wale cabins dobara nahi aate. Ek hi cabin ho to har turn usi ka hai.

**Class `TurnLine` likho.**
- `TurnLine(int k, int m)` line set karta hai.
- `void work(int cabin, const std::function<void(int)>& ring)` ko har cabin ka thread ek baar call karta hai. Ye us cabin ke har turn `t` ke liye `ring(t)` call karta hai, aur cabin ka koi turn na bache to return karta hai.

`ring(t)` thoda time le sakta hai. `ring(t)` ke return hone se pehle turn `t + 1` nahi bajna chahiye. Har line ke liye program rings ko unke khatam hone ke order mein `t:cabin` ki tarah print karta hai. Line hamesha ke liye ruk jaaye to wo `STUCK` print karta hai.
