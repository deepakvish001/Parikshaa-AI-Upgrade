Ek taar par `n` parchiyan laundry bags aane ke order me latki hain: slip `i` ke baad slip `i + 1`. Har ek par room number hai. **Har taar ke liye slip numbers room number ke hisaab se sorted print karo, chhota pehle.** Same room wali slips apna purana order rakhti hain.

Jaise slips `1` se `4` par `305 112 305 112` ho to sorted order `2 4 1 3` hai.

`sortList(val, nxt, head)` function likho (Python aur C me: `sort_list`) jo chain ko **list par merge sort** se sort kare: list todo, hisse sort karo, aur **links badal kar** merge karo. Sorted chain ki pehli slip lautaao. `val[i]` slip `i` ka room number aur `nxt[i]` agli slip hai, "koi nahi" ke liye `0`. Slips ko array me copy mat karo aur library sort use mat karo. Arrays ki jagah asli nodes bana sakte ho.

> **Note:** Taar par `10^5` slips ho sakti hain. Har slip ko sorted hisse me shuru se chal kar uski jagah daalna bahut slow hai.
