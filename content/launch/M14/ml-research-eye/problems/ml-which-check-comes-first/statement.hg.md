Fixed plan aur adaptive plan dono se sahi fix pata lagne tak checks chalane ka sabse sasta tareeka nikaalo.

**Teen functions likho**, pehla baaki do mein use hota hai:

- `is_over(causes, fix, shows)`: kya search khatam hai jab theek `causes` (0 se) abhi possible hon?
- `fixed_plan(fix, price, kit, kit_price, shows)`: achhe fixed plan ki sabse kam cost.
- `adaptive_plan(weight, fix, price, kit, kit_price, shows)`: sabse kam expected cost, lowest terms wali fraction (top, bottom).

`fix`, `price`, `kit`, `kit_price` lists; `shows[e][h]` cause `h` mein check `e` ka outcome.

- `H` **causes** mein se theek ek sahi, probability weight / total weight. Har ek ka ek **fix** number; kai causes ek fix share kar sakte hain.
- `E` **checks**, har ek ki price aur har cause ke liye fixed outcome (koi chance nahi).
- `kit[e]` 0, ya 1 se kit number jiski price ek baar, use zaroorat wali pehli check se pehle.

Cause **still possible** hai agar dekhe saare outcomes se mile. Search khatam jab (1) saare possible causes ka fix same, ya (2) kisi check ke unme do alag outcomes na hon. Shuru mein hi khatam to cost 0. Warna aage badhna padega.

**Fixed plan** pehle se checks tay karke sab chalata hai; achha hai agar baad mein cause kuch bhi ho search khatam ho; cost = prices plus zaroori kits. **Adaptive plan** ab tak ke outcomes dekh kar agli check chunta hai aur search khatam hote hi rukta hai; **expected** cost se jaancha jaata hai.
