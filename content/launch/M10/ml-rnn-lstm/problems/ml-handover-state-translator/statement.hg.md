Hindi station boards ko English banane wale translator ka mean loss aur picks return karo. **Reader** network Hindi line padhta hai; sirf uska aakhri state **writer** network ko jaata hai, jo English line likhta hai.

Dono ye step use karte hain, apne weights ke saath; `e` diye gaye shabd ki table `E` wali row hai:

$$h = \tanh(e W + h_{prev} U + b)$$

**Reader.** Zeros se shuru karta hai aur row `i` ke `src_len[i]` asli shabd padhta hai (kam se kam 1). Unke baad ki padding state ko nahi badalni chahiye.

**Writer.** Us row ke reader state se shuru karta hai. Har jagah `j = 0..M-1` par use ek shabd diya jaata hai, wo ek step leta hai, aur apne `K` shabdon par scores $z = h V + c$ deta hai. Uska **pick** sabse bade score wala shabd hai; tie par sabse chhota word number. Andar kya diya jaata hai:

- `j = 0` par: start word `go`;
- `j > 0` aur `truth[i, j] = 1` par: pichhli jagah ka sahi shabd, `tgt[i, j-1]`;
- `j > 0` aur `truth[i, j] = 0` par: writer ka pichhli jagah ka **apna pick**.

`truth[i, 0]` ka koi matlab nahi. Andar kuch bhi diya ho, jagah ka loss scores ko sahi shabd `tgt[i, j]` se milata hai: $-\log \text{softmax}(z)[tgt_{i,j}]$, natural logarithm. Row ki sirf pehli `tgt_len[i]` jagahen (kam se kam 1) asli hain.

**`handover(src, src_len, tgt, tgt_len, truth, go, enc, dec)` likho.** `src` `(N, S)` hai, `tgt` aur `truth` `(N, M)` hain, sab integers. `enc` me `E (P, D), W (D, H), U (H, H), b (H,)` hain; `dec` me `E (K, G), W (G, H), U (H, H), b (H,), V (H, K), c (K,)`. **Batch ki saari asli target jagahon ka mean loss return karo** aur picks ka `(N, M)` integer array, padding par `-1`. Padding me bache hue word numbers hain. Inputs ko mat badalna. Jagahon par loop chalao, rows par nahi.
