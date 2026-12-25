Sabzi mandi me pyaaz `1, 2, 4, ..., 2^(k-1)` kg ki boriyon me bharta hai. Aaj gate par `2^j` kg wali `cnt[j]` boriyan padi hain.

`n` thele (handcart) hain. Thela `i` ek chakkar me zyada se zyada `cap[i]` kg le ja sakta hai. Ek chakkar me kai boriyan ja sakti hain, par bori kaati nahi ja sakti.

Manager ke paas `q` plans hain. Plan `p` me wo jo bhi thela kiraye par leta hai, wo zyada se zyada `trips[p]` chakkar laga sakta hai. Saari boriyan pahunchani hain.

**Har plan ke liye batao ki kam se kam kitne thele lene padenge.** Kaunse lene hain wo khud chunta hai. Agar saare `n` thele bhi kaafi nahi, to us plan ka jawab `-1` hai.

Function `fewestCarts(n, k, q, cap, cnt, trips)` likho (Python aur C me: `fewest_carts`) jo `q` jawab kram se lautaye.
