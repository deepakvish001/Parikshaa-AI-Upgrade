Ek studio purani photos ko numbers ki rows mein rakhta hai, har pixel ka ek number. Jagah bachane ke liye wo do chhote program chalata hai. **Encoder** photo ke `d` pixels ko sirf `k` numbers mein badalta hai, inhe uska **code** kehte hain. **Decoder** code ko wapas `d` pixels mein badalta hai. Is jodi ko **autoencoder** kehte hain. Dobara bani photo purani ke paas hoti hai, par hamesha barabar nahi.

Yahan dono program seedhe weighted sum hain. Photo $x$ ke liye, jahan $m$ average photo hai:

$$z_j = \sum_{p=1}^{d} (x_p - m_p) \cdot E_{pj}$$

$$\hat{x}_p = m_p + \sum_{j=1}^{k} z_j \cdot D_{jp}$$

$z_j$ code ka `j`-th number hai, $\hat{x}_p$ dobara bani photo ka pixel `p` hai, $E$ mein encoder ke weights hain aur $D$ mein decoder ke.

**`squeeze_and_rebuild(X, m, E, D)` likho.** Inputs float arrays hain: `X` ki shape `(n, d)` hai, har row ek photo; `m` ki shape `(d,)`; `E` ki shape `(d, k)`; `D` ki shape `(k, d)`. Teen cheezein return karo:

- dobara bani photos, shape `(n, d)`;
- har photo ka error, shape `(n,)`: uske `d` pixels par dobara bane aur purane pixel ke farq ke square ka mean;
- studio kitne numbers bachata hai, ek poora number. Pehle wo poora `X` rakhta tha. Ab wo `n` codes rakhta hai, aur `D` aur `m` bhi ek baar, kyunki inke bina koi photo wapas nahi banti. `E` phenk diya jaata hai. Naye tareeke mein zyada numbers lagen to jawab negative hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
