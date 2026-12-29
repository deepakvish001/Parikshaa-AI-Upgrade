`n` stalls ek row me `1` se `n` tak numbered hain, aur stall `i` ka **joy** score `a[i]` hai, jo negative bhi ho sakta hai. Visit karne ke liye stalls `i1 < i2 < ... < im` chuno, kam se kam ek:

- list me ek ke baad doosre visited stall ke beech zyada se zyada `k` ka fark: `i(s+1) − i(s) ≤ k`;
- chalne me pehle visited stall se aakhri tak har stall ki doori par `c` joy jaata hai: kul `c · (im − i1)`.

**Total joy** `a[i1] + a[i2] + ... + a[im] − c · (im − i1)` hai. Kisi bhi stall se shuru aur khatam kar sakte ho.

**Kisi bhi walk ka sabse bada total joy print karo.** Har walk me nuksaan ho to bhi unme se best print karo.

`bestWalk(a, k, c)` function likho (Python aur C me: `best_walk`) jo ye number lautaaye. `n` aur `k` `10^5` ke paas hon to har stall ke liye pichhle saare `k` stalls scan karna bahut slow hai. Totals `10^10` tak ja sakte hain, isliye 64-bit integers use karo.
