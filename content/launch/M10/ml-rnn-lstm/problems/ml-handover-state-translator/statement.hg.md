Ek program station ke boards ko Hindi se English mein badalta hai. Pehla network, **reader**, poori Hindi line padhta hai. Uski final state hi akeli cheez hai jo doosre network, **writer**, ko di jaati hai, jo English line word dar word banata hai.

Dono ek hi tarah ka step lete hain, apne apne weights ke saath. `e` word table `E` ki wo row hai jo andar diye gaye word ki hai:

$$h = \tanh(e W + h_{prev} U + b)$$

**Reader.** Ye zeros se shuru hota hai aur row `i` ke `src_len[i]` asli words padhta hai (kam se kam 1). Unke baad ki padding state ko nahi badal sakti.

**Writer.** Ye us row ki reader wali state se shuru hota hai. Har jagah `j = 0..M-1` par ise ek word diya jaata hai, ye ek step leta hai, aur apne `K` words par scores $z = h V + c$ deta hai. Iska **pick** sabse bade score wala word hai; tie par sabse chhota word number. Andar kya diya jaata hai:

- `j = 0` par: start word `go`;
- `j > 0` par jab `truth[i, j] = 1`: pichhli jagah ka sahi word, `tgt[i, j-1]`;
- `j > 0` par jab `truth[i, j] = 0`: pichhli jagah ka writer ka **apna pick**.

`truth[i, 0]` ka koi matlab nahi hai. Andar kuch bhi diya jaaye, jagah ka loss scores ko sahi word `tgt[i, j]` se milata hai: wo $-\log \text{softmax}(z)[tgt_{i,j}]$ hai, natural logarithm. Row ki sirf pehli `tgt_len[i]` jagahen (kam se kam 1) asli hain.

**`handover(src, src_len, tgt, tgt_len, truth, go, enc, dec)` likho.** `src` `(N, S)` hai, `tgt` aur `truth` `(N, M)` hain, sab integers. `enc` mein `E (P, D), W (D, H), U (H, H), b (H,)` hain; `dec` mein `E (K, G), W (G, H), U (H, H), b (H,), V (H, K), c (K,)`. Return karo **batch ki saari asli target jagahon par mean loss** aur picks ka integer array `(N, M)`, padding par `-1` ke saath. Padding mein bache-khuche word numbers hain. Inputs ko mat badalna. Jagahon par loop chalao, rows par nahi.
