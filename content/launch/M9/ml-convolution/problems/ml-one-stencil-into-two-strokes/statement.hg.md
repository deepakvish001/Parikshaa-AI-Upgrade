Ek phone app selfie ke background ko chaude kernel se soft karta hai. Purane phone par ye dheema hai. Team dekhti hai ki kuch kernels bas ek khade stroke aur ek lete stroke ka guna hain:

$$P_{ij} = c_i \cdot r_j$$

Yahan $c$ `kh` numbers ka column hai aur $r$ `kw` numbers ki row. Aise $P$ ko hum **pure** kernel kahenge. Kisi bhi kernel $K$ ki jagah uske sabse paas wala pure kernel rakha ja sakta hai. Is copy ka error hai

$$E = \sqrt{\sum_{i,j} (K_{ij} - P_{ij})^2}$$

**`two_strokes(kernel, image)` likho.** `kernel` `(kh, kw)` shape ka integer array hai, `image` `(H, W)` shape ka integer array. Teen cheezein return karo:

- `pure`: `True` agar $K$ khud pure hai, yaani sabse chhota mumkin $E$ 0 hai. `0.000001` se kam ko 0 maano.
- `error`: sabse chhota mumkin $E$.
- `out`: `(H - kh + 1, W - kw + 1)` shape ka float array, jo **sabse paas wale pure kernel** $P$ ko ($K$ ko nahi) image par khiskaane se milta hai: padding nahi, stride 1, flip nahi. Har value $P$ aur uske neeche ke pixels ke guna ka sum hai.

Har case mein sabse paas wala $P$ ek hi hota hai. Zeros ka kernel pure hai, uska $P = 0$. Inputs ko mat badalna.
