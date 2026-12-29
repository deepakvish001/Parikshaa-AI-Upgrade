Kaagaz ki patti ko `n` baar ek hi tareeke se aadha modkar khola jaata hai. Ab usme `2^n − 1` silvatein hain, har ek valley `V` ya mountain `M`. `k` mod ke baad left se right padha gaya pattern `S(k)` ye rule maanta hai:

- `S(1)` sirf ek `V` hai;
- `S(k + 1)` pehle `S(k)`, phir ek `V`, phir `S(k)` **ulta** padha hua jisme har `V` ko `M` aur har `M` ko `V` kar diya.

Yaani `S(2) = VVM` aur `S(3) = VVMVVMM`.

Tumhe `q` sawaal milte hain, har ek me `n` aur position `p` (1 se gin kar). **Har sawaal ke liye `S(n)` ki position `p` wali silvat, aur pehli `p` silvaton me kitne `V` hain, print karo.**

Jaise `S(3)` me position 6 `M` hai, aur pehli 6 silvaton `VVMVVM` me 4 `V` hain.

Recursive function `crease(n, p)` likho jo dono jawab lautaaye. `n` 60 tak ho sakta hai, isliye `S(n)` me `10^18` se zyada silvatein hain: use bana nahi sakte. Positions aur ginti ko 64-bit integers chahiye (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`).
