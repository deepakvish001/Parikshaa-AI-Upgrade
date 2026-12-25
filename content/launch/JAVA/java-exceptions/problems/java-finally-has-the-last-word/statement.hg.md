Hostel mein class `Washer` ki ek washing machine hai. Uske methods ye hain:

- `lock()` door band karke lock karta hai.
- `spin(clothes)` kapde dhota hai. Jitne minutes chala wo meter mein jodta hai. Ye throw bhi kar sakta hai.
- `meter()` meter par likhe minutes deta hai.
- `reset()` meter ko 0 kar deta hai.
- `unlock()` door kholta hai.

**Method `static int wash(Washer m, int clothes)` likho.** Ye door lock karta hai aur ek baar spin karta hai.

- Spin theek chale to is wash ke meter wale minutes return karo.
- `spin` `IllegalStateException` throw kare (kapde zyaada) to `-1` return karo.
- `spin` `PowerCut` throw kare to tumhara method use handle na kare: caller karega.

**Teeno** cases mein method khatam hone par meter 0 aur door open hona chahiye.

Method ke aas paas ka program har student ke liye use call karta hai aur jo hua wo, phir meter aur door print karta hai.
