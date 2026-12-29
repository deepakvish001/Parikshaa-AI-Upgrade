Photo **tiles** (patches) par attention nikaalo, jahan row aur column ki position channel pairs ghumakar di jaati hai.

`R` rows aur `C` columns tiles wali photo `1 + R · C` tokens banti hai: pehle ek **class token**, jo poori photo ke liye bolta hai aur jiski usme koi jagah nahi, phir tiles row dar row, baayein se daayein. Rows aur columns 0 se ginte hain. Album ki alag alag shape wali saari photos ke tokens ek ke baad ek `T` tokens ki ek row me rakhe jaate hain.

Pair $(a, b)$ angle $\theta$ se aise ghumta hai:

$$(a, b) \rightarrow (a\cos\theta - b\sin\theta,\ a\sin\theta + b\cos\theta)$$

`d`, 4 ka multiple hai. **Pehle** `d/2` channels tile ki **row** se ghumte hain, **aakhri** `d/2` uske **column** se. Har aadhe me padosi pairs $j = 0, \ldots, d/4 - 1$ banate hain: us aadhe ke channels $2j$ aur $2j+1$. Pair $j$ itna ghumta hai

$$\theta = \text{place} \cdot \text{base}^{-4j/d}$$

jahan place pehle aadhe me row aur aakhri aadhe me column hai. Class token **bilkul nahi ghumta**.

Queries aur keys ghumti hain, values nahi. Query ka key par score unka dot product bhaag $\sqrt{d}$ hai. Token **apni photo ke saare tokens** dekhta hai, khud ko aur class token ko bhi, aur doosri photo ke kisi ko nahi. Inpar softmax weights deta hai, aur output values ka weighted sum hai.

**`album_attention(q, k, v, grids, base)` likho.** `q` aur `k` `(H, T, d)` shape ke float64 arrays hain (`H` heads), `v` ki shape `(H, T, m)` hai, aur `grids` `(P, 2)` shape ka integer array jisme har photo ke `R` aur `C` order me hain. **Outputs return karo**, shape `(H, T, m)`. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur outputs print karta hai.
