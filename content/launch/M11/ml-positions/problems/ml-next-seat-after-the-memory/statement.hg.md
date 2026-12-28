Ek chat model text ko **chunks** mein padhta hai: pehle sawaal, phir ek-do word karke. Purane words wo dobara nahi padhta. Unki keys aur values ek memory mein rakhta hai, jise **cache** kehte hain.

Har token ka ek seat number hai: 0, 1, 2, … **poore** text mein, apne chunk ke andar nahi. Score nikaalne se pehle queries aur keys (values nahi) apni seat $p$ ke hisaab se ghumayi jaati hain. Channels $2j$ aur $2j+1$ milkar pair $j$ bante hain, jiski speed $w_j = \text{base}^{-2j/d}$ hai:

$$x'_{2j} = x_{2j}\cos(p w_j) - x_{2j+1}\sin(p w_j)$$

$$x'_{2j+1} = x_{2j}\sin(p w_j) + x_{2j+1}\cos(p w_j)$$

Query $q'$ ka key $k'$ ke saath score $q' \cdot k' / \sqrt{d}$ hai. Token khud tak ke saare tokens ko dekhta hai, baad wale ko kabhi nahi. Allowed scores par softmax se weights milte hain, aur output values ka weighted sum hai.

**`read_chunk(cache_k, cache_v, q, k, v, base)` likho**, jo `n` naye tokens aur `H` heads wale ek chunk ko sambhale. Saare arrays float64 hain:

- `cache_k` ki shape `(H, past, d)` hai: pehle ke saare tokens ki keys, jo **pehle se ghumi hui** hain. `cache_v` ki shape `(H, past, m)` hai. Pehle chunk ke liye `past` 0 hai.
- `q` aur `k` ki shape `(H, n, d)` hai aur ye **abhi ghumi nahi** hain. `v` ki shape `(H, n, m)` hai.

`(out, new_cache_k, new_cache_v)` return karo, shapes `(H, n, m)`, `(H, past + n, d)` aur `(H, past + n, m)`. Naya cache tumhari agli call mein jaata hai. Text kaise bhi kate, outputs wahi hone chahiye jo poora text ek saath padhne par aate. Inputs ko mat badalna.

Function ke aas paas ka program text kaatta hai, har chunk par tumhe ek baar call karta hai aur saare outputs print karta hai.
