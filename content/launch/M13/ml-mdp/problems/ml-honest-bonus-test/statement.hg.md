Room `s` se room `s2` ke har move par bonus `F(s, s2)` milta hai. Aisi table **honest** (potential-based, yaani best behaviour kabhi nahi badalta) hai agar har room `s` ka ek mark $\Phi(s)$ ho jisse har move ka bonus ye bane:

$$F(s, s_2) = \gamma \cdot \Phi(s_2) - \Phi(s)$$

jahan $\gamma$ = `gamma`. Tay karo ki marks hain ya nahi, aur unhe dhundho.

**`find_marks(n, src, dst, bonus, gamma)` likho.** Rooms 0 se `n - 1` hain. Move `i` room `src[i]` se room `dst[i]` jaata hai, bonus `bonus[i]`.

- Koi marks **saare** moves ko explain na karein to `None` return karo.
- Warna `n` marks float array mein return karo.

Do rooms ek **group** mein hain jab moves ki chain unhe jodti ho, kisi bhi disha mein. Kuch groups mein marks ka ek hi set fit hota hai: wahi do. Baaki mein kai fit hote hain: wo do jisme **group ke sabse chhote number wale room ka mark 0** ho. Bina moves wala room apna alag group hai.

Move usi room par wapas aa sakta hai, aur rooms ka same pair kai baar aa sakta hai. Move tab explained hai jab dono sides ka farak 0.000001 se zyada na ho. Jo table honest nahi, usme koi bhi marks lo, kisi move mein galti 0.0001 se zyada rahegi. Inputs ko mat badalna.
