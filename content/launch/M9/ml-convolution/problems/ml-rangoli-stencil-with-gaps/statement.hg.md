Diye value ki padding, stride aur dilation wala 2-D convolution chalao.

Settings (rows, columns) pairs mein aati hain:

- **pad** $(p_h, p_w)$: upar neeche $p_h$ rows aur left right $p_w$ columns jodo, har juda number `fill` hai, 0 nahi;
- **stride** $(s_h, s_w)$: stencil kitna chalta hai;
- **dilation** $(d_h, d_w)$: padosi weights $d_h$ rows ya $d_w$ columns door (1 matlab saath saath).

Padded grid $P$ aur $k_h \times k_w$ size ke weights $K$ ke saath, palte bina:

$$Y[r, c] = \sum_{i=0}^{k_h - 1} \sum_{j=0}^{k_w - 1} K[i, j] \cdot P[r s_h + i d_h, \; c s_w + j d_w]$$

har us $r$, $c$ ke liye jahan saare weights $P$ ke andar hon. $n$ wali side se

$$\left⌊\frac{n + 2p - d(k - 1) - 1}{s} \right⌋ + 1$$

values aati hain.

**`stencil_pass(grid, weights, stride, pad, dilation, fill)` likho.** `grid`, `weights` 2-D integer arrays hain, `fill` whole number. $Y$ return karo. Stencil hamesha kam se kam ek baar fit hota hai. Inputs ko mat badalna. Sabse bade cases mein lagbhag 140 million products hain, to chaar plain Python loops bahut slow hain.
