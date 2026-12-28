Ek team ka budget tay hai. Machine kiraye par lene se pehle use ek planned decoder ke chaar numbers kaagaz par chahiye.

**Model.** Isme `V` words hain, width `d`, `L` ek jaisi layers, `h` query heads aur `g` key-value heads. Ek head ki width $k = d / h$ hai. Kisi matrix mein bias nahi hai.

- Embedding table $V \times d$ ka.
- Har layer mein attention ki chaar matrices: queries $d \times d$, keys $d \times gk$, values $d \times gk$, output $d \times d$.
- Har layer mein gated feed-forward hissa: **teen** matrices, har ek mein $d \cdot f$ numbers.
- Har layer mein do norms, aur aakhri layer ke baad ek aur norm. Ek norm mein $d$ numbers hote hain.
- Output head $d \times V$ ka. Agar `tied` 1 hai, to ye wahi embedding table hai, isliye naye numbers nahi judte.

**Chaar numbers.**

1. $P$, saare parameters ki ginti.
2. `D` tokens ke training flops, jab tokens `s` ki rows mein padhe jaate hain:

$$F = 3 \cdot D \cdot (2M + 4 \cdot L \cdot d \cdot s)$$

Yahan $M$ un saari matrices ke numbers ginta hai jinse token ka **multiply** hota hai: attention, feed-forward aur output head, tied ho ya na ho. Embedding dekhna multiplication nahi hai, aur norms chhod diye jaate hain.

3. Training memory, bytes mein. Weights har parameter ke `p` bytes lete hain, aur gradients `p` bytes aur. Adam har parameter ke **do** aur numbers rakhta hai, hamesha 4 bytes ke.
4. Cache, bytes mein, jab `s` tokens ki `b` rows likhi ja rahi hain. Har layer har token ki keys aur values rakhti hai, apne `g` key-value heads ke liye, `p` bytes per number.

**`weigh_model(V, d, L, h, g, f, tied, s, D, p, b)` likho** aur chaaron whole numbers isi order mein return karo. Wo exact hone chahiye.
