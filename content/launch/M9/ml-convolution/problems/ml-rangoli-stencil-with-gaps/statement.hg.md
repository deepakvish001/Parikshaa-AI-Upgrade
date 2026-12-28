Rangoli dots ke grid par banti hai, aur har dot mein ek number hai: kitna powder hai. Uske aas paas ka farsh har taraf aage badhta hai, aur farsh ke har dot mein ek hi number `fill` hai.

Stencil weights ki ek chhoti table hai. Uske chhed paas paas hona zaroori nahi. Settings jodon mein aati hain, pehle rows ke liye aur phir columns ke liye:

- **pad** $(p_h, p_w)$: upar aur neeche farsh ki $p_h$ rows jodo, aur baayein aur daayein farsh ke $p_w$ columns. Har joda hua number `fill` hai, 0 nahi;
- **stride** $(s_h, s_w)$: stencil ek baar mein $s_h$ rows neeche ya $s_w$ columns daayein jaati hai;
- **dilation** $(d_h, d_w)$: paas paas ke chhed $d_h$ rows ya $d_w$ columns door hain, yaani 1 ka matlab bilkul saath.

Padded grid ko $P$ aur weights ko $K$ kaho, jiska size $k_h \times k_w$ hai. Stencil ghumayi nahi jaati. Ginti 0 se ho to output ye hai

$$Y[r, c] = \sum_{i=0}^{k_h - 1} \sum_{j=0}^{k_w - 1} K[i, j] \cdot P[r s_h + i d_h, \; c s_w + j d_w]$$

har us $r$ aur $c$ ke liye jahan saare chhed $P$ ke andar hon. $n$ dots ki side par itni values milti hain:

$$\left\lfloor \frac{n + 2p - d(k - 1) - 1}{s} \right\rfloor + 1$$

**`stencil_pass(grid, weights, stride, pad, dilation, fill)` likho.** `grid` aur `weights` 2-D integer arrays hain, pehle rows. `stride`, `pad` aur `dilation` jode hain (rows, columns) aur `fill` ek poora number hai. 2-D array $Y$ return karo. Stencil kam se kam ek baar hamesha aati hai. Inputs ko mat badalna.

Sabse bade cases mein lagbhag 70 million products hain, isliye plain Python ke chaar loops bahut dheeme hain. Function ke aas paas ka program cases padhta hai aur result print karta hai.
