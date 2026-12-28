Pahaadon mein ek chhoti observatory raat ke aasman ki photo leti hai. Ek taare ki chamak sau se zyada pixels mein phailti hai, isliye uske stencils bahut bade hain: kabhi kabhi photo se bhi bade.

Photo `x` ka shape `(C, H, W)` hai: channel, row, column. Stencils `w` ka shape `(M, C, kh, kw)` hai. Photo ke chaaron taraf `pad` zeros ka border lagta hai. Phir har stencil us par khisakta hai, stride 1, **bina flip kiye**:

$$\text{out}_{m r s} = \sum_{c} \sum_{i, j} w_{m c i j} \cdot \text{padded}_{c, r + i, s + j}$$

**`wide_stencils(x, w, pad)` likho.** Dono inputs integer arrays hain. `(M, oh, ow)` shape ka float array `out` return karo, jahan `oh = H + 2·pad - kh + 1` aur `ow = W + 2·pad - kw + 1`. Inputs ko mat badalna.

Sabse bade tests mein ek photo aur uske saare stencils ko jagah dar jagah jodne mein 10 billion se zyada guna lagte hain. Loop kitna bhi achha likha ho, ye time limit mein nahi aata. Tumhare tareeke ka kharch 5 by 5 aur 120 by 120 ke stencil ke liye lagbhag barabar hona chahiye.
