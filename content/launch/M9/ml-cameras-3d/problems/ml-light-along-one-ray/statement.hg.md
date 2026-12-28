Ek drone ka khet ka 3-D model deewaron se nahi bana. Wo rangeen dhund ke naram gole hain, beech mein ghane aur bahar patle. Tumhe us photo ke pixels rangne hain jo ek camera is dhund ki leta.

**Camera** `centre` ($C$) par khada hai, aur rotation matrix `R` ki rows uski right, down aur forward directions hain. `lens` mein `fx, fy, cx, cy` hain. Jis jagah ke camera coordinates $(X, Y, Z) = R\,(P - C)$ hain wo $u = f_x X / Z + c_x$, $v = f_y Y / Z + c_y$ par dikhti hai. Yahan $Z$ **depth** hai: jagah kitna saamne hai, na ki us tak ki ray kitni lambi hai.

**Dhund.** Gole $j$ ka beech $m_j$, radius $r_j$, strength $a_j$ aur ek rang (red, green, blue) hai. Jagah $P$ par wo itni density jodta hai:

$$\sigma_j(P) = a_j \exp\left(-\frac{\|P - m_j\|^2}{2 r_j^2}\right)$$

$P$ par density $\sigma$ saare golon ka sum hai. $P$ par rang golon ke rangon ka mean hai, har ek ka weight uska $\sigma_j(P)$.

**Ray.** `near` se `far` tak ki depth ko barabar motai ke `slabs` slabs mein kaato. Har slab mein density aur rang us jagah lo jahan pixel ki ray slab ki **beech wali depth** ko paar karti hai, aur unhe poore slab ke liye maano. Agar ray slab ke andar $\ell$ lambai chalti hai, to slab apne tak pahunchi light ka $\alpha = 1 - e^{-\sigma \ell}$ hissa rok leta hai aur baaki aage jaane deta hai. Tirchhi ray slab mein uski motai se zyada lambi chalti hai.

Slab ka **weight** $w$ pixel ki light ka wo hissa hai jo wahan rukta hai: uska $\alpha$ guna wo hissa jo camera ke zyada paas wale saare slabs paar kar aaya. Har pixel ke liye batao:

- rang: $w$ guna slab ke rang ka sum, aur saath mein `background` guna wo light jo har slab paar kar gayi;
- opacity: weights ka sum;
- mean depth: slabs ki beech wali depths ka mean jisme weight $w$ hai, ya `far` agar opacity 0.001 se kam hai.

**`paint_pixels(lens, R, centre, pixels, near, far, slabs, balls, background)` likho.** `pixels` ki shape `(n, 2)` hai; `balls` ki shape `(b, 8)`, har row $m_x, m_y, m_z, r, a$, red, green, blue. Rang shape `(n, 3)`, opacities shape `(n,)` aur mean depths shape `(n,)` return karo. Inputs ko mat badalna.
