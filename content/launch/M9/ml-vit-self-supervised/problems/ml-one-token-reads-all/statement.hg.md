**Class token** ko saare patch tokens par attend karne do, aur photo par attention map do.

`D` numbers wale $N = gh \cdot gw$ tile tokens ke saath:

1. Class token upar rakho (`N + 1` rows) aur position table jodo (row 0 class token ki): $Z$, rows $z_0, \dots, z_N$.
2. Keys $k_i = z_i W_K$, values $v_i = z_i W_V$; sirf class token poochhta hai, $q = z_0 W_Q$. Tables `(D, d)`.
3. $$s_i = \frac{q \cdot k_i}{\sqrt{d}}, \qquad a_i = \frac{e^{s_i}}{\sum_{j=0}^{N} e^{s_j}}$$
4. Output $o = \sum_{i=0}^{N} a_i v_i$.

Map mein uska khud par dekhna hata dete hain aur tile weights ko sum 1 tak scale karte hain:

$$m_i = \frac{a_i}{\sum_{j=1}^{N} a_j}, \qquad i = 1, \dots, N$$

**`read_out(cls, tiles, pos, wq, wk, wv, gh, gw)` likho.** Shapes `(D,)`, `(N, D)`, `(N + 1, D)` aur teen `(D, d)`. $a_0$, map $m$ `(gh, gw)` aur $o$ `(d,)` return karo. Tiles upar left se row by row hain.

Scores millions mein ja sakte hain, aur $a_0$ 1 ke itna paas ho sakta hai ki kuch bacha na lage; map tab bhi sahi hona chahiye. 10000 tiles ho sakti hain, aur saare tokens by saare tokens wali table memory mein nahi aati.
