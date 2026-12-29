Training run step $k$ ke baad saved file se dobara chalaya gaya. Gradients aur restart ke baad log hue weights se nikaalo ki file mein kya nahi tha.

Har weight ke averages $m$ aur $v$ step 1 se pehle 0 hain, aur run ka step counter $t$ bhi 0 se shuru hota hai. Gradient $g$ wala step:

$$t \leftarrow t + 1 \qquad m \leftarrow b_1 m + (1 - b_1) g \qquad v \leftarrow b_2 v + (1 - b_2) g^2$$

$$w \leftarrow w - lr \cdot \frac{m / (1 - b_1^t)}{\sqrt{v / (1 - b_2^t)} + eps}$$

Weights sahi save hue the. Step $k$ aur step $k + 1$ ke beech theek in mein se ek hua:

- `0`: kuch nahi khoya;
- `1`: $m$ kho gaya, to har weight ke liye phir 0;
- `2`: $v$ kho gaya, to phir 0;
- `3`: counter kho gaya, to $t$ phir 0, jabki $m$, $v$ bache;
- `4`: teeno kho gaye.

**`what_was_lost(grads, k, w_stop, log, lr, b1, b2, eps)` likho.** `grads` `(k + s, d)` hai, har step ki ek row. `w_stop` mein step $k$ ke baad ke weights hain. `log` `(s, d)` hai: steps $k + 1$ se $k + s$ ke baad ke weights, 6 decimals tak round. Return karo:

- 0 se 4 tak code;
- **hop**: is nuksaan ke saath step $k + 1$ ki length $\|\Delta w\|$, us same step ki length se divide jab kuch na khoya ho. Dono rule se lo, rounded log se nahi.

Guarantee hai: sahi code rounding tak log se milta hai, har doosra code kisi logged number ko `0.0001` ya zyada se chookta hai, aur healthy step $k + 1$ `0.0001` se chhota nahi. Inputs ko mat badalna.
