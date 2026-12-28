Ek photo model har photo ko chaukor **tiles** mein kaatta hai. Tiles ki `R` rows aur `C` columns wali photo `1 + R · C` tokens banti hai: pehle ek **class token**, jo poori photo ki taraf se bolta hai aur jiski photo mein koi jagah nahi, phir tiles row by row, left se right. Rows aur columns 0 se gine jaate hain.

Ek album mein alag alag shape ki photos hain. Kaam bachane ke liye sabke tokens ek ke baad ek, `T` tokens ki ek hi line mein rakhe jaate hain.

Position batane ke liye channels ke pairs ghumaye jaate hain. Pair $(a, b)$ angle $\theta$ se aise ghumta hai:

$$(a, b) \rightarrow (a\cos\theta - b\sin\theta,\ a\sin\theta + b\cos\theta)$$

`d` 4 ka multiple hai. **Pehle** `d/2` channels tile ki **row** ke saath ghumte hain, **aakhri** `d/2` uske **column** ke saath. Har half ke andar padosi channels se pairs $j = 0, \ldots, d/4 - 1$ bante hain: us half ke channels $2j$ aur $2j+1$. Pair $j$ itna ghumta hai:

$$\theta = \text{place} \cdot \text{base}^{-4j/d}$$

yahan place pehle half mein row hai aur aakhri half mein column. Class token **bilkul nahi ghumta**.

Queries aur keys ghumti hain, values nahi. Query ka key ke saath score unka dot product hai, $\sqrt{d}$ se divide karke. Har token **apni photo ke saare tokens** ko dekhta hai, khud ko aur class token ko bhi, aur kisi doosri photo ke token ko nahi. In par softmax se weights milte hain, aur output values ka weighted sum hai.

**`album_attention(q, k, v, grids, base)` likho.** `q` aur `k` float64 arrays hain, shape `(H, T, d)`, `H` heads ke liye. `v` ki shape `(H, T, m)` hai, aur `grids` integer array hai, shape `(P, 2)`, jisme har photo ke `R` aur `C` kram se hain. Outputs return karo, shape `(H, T, m)`. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur outputs print karta hai.
