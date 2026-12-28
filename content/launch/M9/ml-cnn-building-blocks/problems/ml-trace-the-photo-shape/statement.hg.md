Ek mandi camera aur ek chhote network se aam ki grading karti hai. Kisi ne layers ki list haath se type ki, aur program ek lambe error ke saath ruk jaata hai. Kuch bhi chalane se pehle, list mein photo ke **shape** ke peeche peeche chalo.

Photo ka shape shuru mein $(C, H, W)$ hai: channels, rows, columns. Numbers ki seedhi list ka shape $(n)$ hai. Layer chaar tarah ki hoti hai:

- `conv c_in c_out k s p`: $k \times k$ kernel, stride $s$, aur **har** taraf $p$ khaali rows ya columns. Ise teen axes aur theek `c_in` channels chahiye. Naya shape $(c_{out}, H', W')$ hai.
- `pool k s`: $k \times k$ window, stride $s$, koi padding nahi. Ise teen axes chahiye aur channels wahi rehte hain.
- `flatten`: $(C, H, W)$ ko $(C \cdot H \cdot W)$ banata hai. Ise teen axes chahiye.
- `dense n_in n_out`: ise theek `n_in` numbers ki seedhi list chahiye aur ye $(n_{out})$ deta hai.

`conv` aur `pool` (jahan $p = 0$) mein har side ka ek hi rule hai, neeche round karke:

$$H' = \left⌊\frac{H + 2p - k}{s} \right⌋ + 1$$

Window kam se kam ek baar aani chahiye: $H + 2p \ge k$, aur $W$ ke liye bhi yahi. Jab layer ki koi zaroorat poori na ho, to wo **kaam nahi kar sakti**.

**`trace_shapes(shape, layers)` likho.** `shape` ek tuple `(C, H, W)` hai. `layers` tuples ki list hai, jaise `("conv", 3, 8, 5, 1, 2)`, `("pool", 2, 2)`, `("flatten",)` aur `("dense", 200, 10)`. Do cheezein return karo: har us layer ke baad ke shapes (tuples) ki list jo chali, aur pehli layer ka number jo kaam nahi kar sakti, ginti 1 se, ya `0` jab sab chalein. Usi layer par ruk jao.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
