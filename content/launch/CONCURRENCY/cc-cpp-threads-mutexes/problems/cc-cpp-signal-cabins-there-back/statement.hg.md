`k` cabins, `0` se `k-1`, har ek ka apna thread hai. Turns `1` se `m` order mein bajte hain, aur turn **jaata aur lautta** hai: cabins `0, 1, ..., k-1, k-2, ..., 1, 0, 1, ...`. Disha badalne par kinaare wale dobara nahi aate. Ek cabin ho to har turn usi ka.

**Class `TurnLine` likho.**

- `TurnLine(int k, int m)` line set karta hai.
- `void work(int cabin, const std::function<void(int)>& ring)` har cabin ka thread ek baar call karta hai. Ye us cabin ke har turn `t` ke liye `ring(t)` call karta hai, aur koi turn na bache to return karta hai.

`ring(t)` thoda time le sakta hai. `ring(t)` ke return se pehle turn `t + 1` nahi bajna chahiye. Har line ke liye program rings ko khatam hone ke order mein `t:cabin` ki tarah print karta hai. Line ruk jaaye to `STUCK`.
