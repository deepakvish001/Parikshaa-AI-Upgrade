Makar Sankranti se pehle Ahmedabad me Salim chacha lambi pattiyon se patang ka kaagaz kaatte hain. Pattiyon par nishaan lagaane ke liye wo ek patti ko `n` baar aadha modte hain, hamesha ek hi tarah, aur phir khol dete hain. Ab patti par ek line me `2^n − 1` silvatein hain. Har silvat ya to neeche jhukti hai, **valley** `V`, ya upar, **mountain** `M`.

Salim chacha ne pattern ke peeche ka niyam pakad liya hai. `k` folds ke baad ke pattern ko `S(k)` kaho, baayen se daayen padha hua:

- `S(1)` ek akela `V` hai;
- `S(k + 1)` hai `S(k)`, phir beech me ek `V`, phir `S(k)` **ulta** padha hua, har `V` ko `M` aur har `M` ko `V` banakar.

To `S(2) = VVM` aur `S(3) = VVMVVMM`.

Unka bhatija Arif `q` sawaal poochhta hai. Har sawaal me `n` aur ek jagah `p` hai (1 se ginkar). **Har sawaal ke liye `S(n)` ki jagah `p` wali silvat print karo, aur `S(n)` ki pehli `p` silvaton me kitni `V` silvatein hain.**

Jaise, `S(3) = VVMVVMM`: jagah 6 par `M` hai, aur pehli 6 silvaton `VVMVVM` me 4 `V` hain.

Ek recursive function `crease(n, p)` likho jo dono jawab lautaye. `n` 60 ho sakta hai, to `S(n)` me `10^18` se zyada silvatein hain: tum use bana nahi sakte. Jagah aur ginti ke liye 64-bit integers chahiye (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`).
