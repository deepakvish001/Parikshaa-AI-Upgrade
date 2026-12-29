Rotary positions ke saath, pehle ke keys aur values ke **cache** se naye tokens ke ek **chunk** ki attention nikaalo.

Chat model text chunks me padhta hai aur purane words dobara nahi padhta. Har token ki seat number hai: **poore** text par 0, 1, 2, …, chunk ke andar nahi. Score se pehle queries aur keys (values nahi) apni seat $p$ se ghumayi jaati hain. Channels $2j$ aur $2j+1$ pair $j$ hain, speed $w_j = \text{base}^{-2j/d}$:

$$x'_{2j} = x_{2j}\cos(p w_j) - x_{2j+1}\sin(p w_j)$$

$$x'_{2j+1} = x_{2j}\sin(p w_j) + x_{2j+1}\cos(p w_j)$$

Query $q'$ ka key $k'$ par score $q' \cdot k' / \sqrt{d}$ hai. Token khud tak ke har token ko dekhta hai, baad wale ko kabhi nahi. Allowed scores par softmax weights deta hai, aur output values ka weighted sum hai.

**`read_chunk(cache_k, cache_v, q, k, v, base)` likho**, `n` naye tokens aur `H` heads wale ek chunk ke liye. Saare arrays float64 hain:

- `cache_k` ki shape `(H, past, d)` hai: saare pehle tokens ke keys, **pehle se ghumaye hue**. `cache_v` ki `(H, past, m)`. Pehle chunk me `past` 0 hai.
- `q` aur `k` ki shape `(H, n, d)` hai aur ye **abhi ghumaye nahi**. `v` ki `(H, n, m)`.

**`(out, new_cache_k, new_cache_v)` return karo**, shapes `(H, n, m)`, `(H, past + n, d)` aur `(H, past + n, m)`. Naya cache tumhari agli call me jaata hai. Text kaise bhi kata ho, outputs poore text par ek pass ke barabar hone chahiye. Inputs ko mat badalna.

Function ke aas paas ka program text kaat ta hai, har chunk ke liye tumhe ek baar bulata hai aur saare outputs print karta hai.
