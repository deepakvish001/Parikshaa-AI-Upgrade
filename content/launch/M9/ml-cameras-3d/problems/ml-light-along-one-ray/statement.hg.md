Rangeen dhund ke narm golon (3D Gaussian blobs) ko dekhne wale camera ke pixels render karo.

**Camera.** Wo `centre` ($C$) par khada hai; rotation matrix `R` ki rows uski right, down aur forward directions hain. `lens` mein `fx, fy, cx, cy` hain. Camera coordinates $(X, Y, Z) = R(P - C)$ wali jagah $u = f_x X / Z + c_x$, $v = f_y Y / Z + c_y$ par dikhti hai. $Z$ **depth** hai (kitna aage), ray ki length nahi.

**Dhund.** Ball $j$ ka middle $m_j$, radius $r_j$, strength $a_j$ aur colour hai. Wo density jodti hai

$$\sigma_j(P) = a_j \exp\left(-\frac{\|P - m_j\|^2}{2 r_j^2}\right)$$

$P$ par density $\sigma$ saari balls ka sum hai. $P$ par colour ball colours ka $\sigma_j(P)$ se weighted mean hai.

**Ray.** `near` se `far` tak depths ko `slabs` barabar slabs mein kaato. Har slab ke liye wahan ki density aur colour lo jahan ray uski **middle depth** kaat-ti hai. Ray slab ke andar $\ell$ length chale (tirchhi ray mein motai se zyada) to slab pahunchi roshni ka $\alpha = 1 - e^{-\sigma \ell}$ hissa rokti hai.

Slab ka **weight** $w$ uska $\alpha$ guna wo hissa hai jo saari paas wali slabs paar kar gaya. Har pixel ke liye:

- colour: $w$ guna slab colour ka sum, plus `background` guna wo roshni jo har slab paar gayi;
- opacity: weights ka sum;
- mean depth: middle depths ka $w$ se weighted mean, ya opacity 0.001 se kam ho to `far`.

**`paint_pixels(lens, R, centre, pixels, near, far, slabs, balls, background)` likho.** `pixels` `(n, 2)` hai; `balls` `(b, 8)`, rows $m_x, m_y, m_z, r, a$, red, green, blue. Colours `(n, 3)`, opacities `(n,)`, mean depths `(n,)` return karo. Inputs ko mat badalna.
