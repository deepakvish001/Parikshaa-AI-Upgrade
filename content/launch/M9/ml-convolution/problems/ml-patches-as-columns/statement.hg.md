Image patches ko columns ki tarah bichhao, unse convolution nikaalo, aur gino ki har pixel kitni baar dhaka.

`x` `(N, C, H, W)` hai, weights `w` `(M, C, kh, kw)`, `b` mein har kernel ka ek bias. Kernels palte nahi jaate. Chaaron taraf `pad` zeros lagao; window `stride` pixels chalti hai. To neeche `oh = floor((H + 2·pad - kh) / stride) + 1` aur side mein `ow = floor((W + 2·pad - kw) / stride) + 1` jagahein hain.

**`layer_by_columns(x, w, b, stride, pad)` likho.** Saare inputs integer arrays hain. Return karo:

- `cols` `(C·kh·kw, N·oh·ow)`. Har **column** ek patch hai: pehle channel 0 poora, phir channel 1, aur aage; channel ke andar row by row. **Columns** photo ke order mein, phir window jagah ke: upar wali row left se right, phir agli row.
- `out` `(N, M, oh, ow)`:

$$\text{out} = b_m + \sum_{c, i, j} w_{m c i j} \cdot \text{patch}_{c i j}$$

- `counts` `(H, W)`: **ek** photo ke har asli pixel ko kitni window jagahein dhakti hain. Border shamil nahi. Na pahunchne wale pixel ka 0.

Inputs ko mat badalna.
