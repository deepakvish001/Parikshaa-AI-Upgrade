Photo jitne bade kernels wali convolution chalao, time limit ke andar tez.

`x` `(C, H, W)` hai, stencils `w` `(M, C, kh, kw)`. Chaaron taraf `pad` zeros lagao, phir har stencil slide karo, stride 1, **bina palte**:

$$\text{out}_{m r s} = \sum_{c} \sum_{i, j} w_{m c i j} \cdot \text{padded}_{c, r + i, s + j}$$

**`wide_stencils(x, w, pad)` likho.** Dono inputs integer arrays hain. Float array `out` `(M, oh, ow)` return karo, `oh = H + 2·pad - kh + 1` aur `ow = W + 2·pad - kw + 1`. Inputs ko mat badalna.

Sabse bade tests mein ek photo aur uske saare stencils ko jagah by jagah 10 billion se zyada products chahiye, jo time limit mein nahi aata. Tumhare tareeke ka kharcha 5 by 5 aur 120 by 120 stencil ke liye lagbhag barabar hona chahiye.
