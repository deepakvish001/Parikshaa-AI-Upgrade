Machine kiraye par lene se pehle planned decoder ke chaar numbers kaagaz par nikaalo.

**Model.** Isme `V` words, width `d`, `L` barabar layers, `h` query heads aur `g` key-value heads hain. Ek head ki width $k = d / h$. Kisi matrix me bias nahi.

- $V \times d$ ki embedding table.
- Har layer me chaar attention matrices: queries $d \times d$, keys $d \times gk$, values $d \times gk$, output $d \times d$.
- Har layer me gated feed-forward hissa: **teen** matrices, har ek me $d \cdot f$ numbers.
- Har layer me do norms, aur aakhri layer ke baad ek aur norm. Norm me $d$ numbers hain.
- $d \times V$ ka output head. `tied` 1 ho to ye embedding table hi hai, to naye numbers nahi judte.

**Chaar numbers.**

1. $P$, saare parameters ki ginti.
2. `D` tokens ke training flops, `s` tokens ki rows me padhe:

$$F = 3 \cdot D \cdot (2M + 4 \cdot L \cdot d \cdot s)$$

Yahan $M$ un saari matrices ke numbers ginta hai jinse token **guna** hota hai: attention, feed-forward aur output head, tied ho ya na ho. Embedding dekhna multiplication nahi, aur norms chhodte hain.

3. Training memory bytes me. Weights har parameter ke `p` bytes lete hain, aur gradients `p` bytes aur. Adam har parameter ke **do** aur numbers rakhta hai, hamesha 4 bytes ke.
4. Cache bytes me jab `s` tokens ki `b` rows likhi ja rahi hon. Har layer har token ke keys aur values rakhti hai, apne `g` key-value heads ke liye, har number `p` bytes.

**`weigh_model(V, d, L, h, g, f, tied, s, D, p, b)` likho** aur chaar whole numbers isi order me return karo. Ye exact hone chahiye.
