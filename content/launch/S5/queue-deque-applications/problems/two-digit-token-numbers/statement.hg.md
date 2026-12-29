Tokens me **sirf do digits** `d1` aur `d2` use ho sakte hain, kitni bhi baar. 3 aur 7 ke saath badhte order me `3, 7, 33, 37, 73, 77, 333, …` hain. **`t` sawaalon me se har `k` ke liye aisa `k`-th sabse chhota number print karo.**

Queue use karo. `buildTokens(a, b, m)` function likho (Python aur C me: `build_tokens`), jahan `a < b` do digits hain, jo `m` sabse chhote numbers badhte order me lautaaye. Input me digits kisi bhi order me aa sakte hain.

100000-we token me 16 digits hain: 64-bit integers use karo (JavaScript me, jo sirf `2^53` tak exact hai, strings).
