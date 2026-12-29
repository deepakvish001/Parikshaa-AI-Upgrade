Render pixels of a camera looking at soft balls of coloured haze (3D Gaussian blobs).

**Camera.** It stands at `centre` ($C$); the rows of rotation matrix `R` are its right, down and forward directions. `lens` holds `fx, fy, cx, cy`. A place with camera coordinates $(X, Y, Z) = R(P - C)$ is seen at $u = f_x X / Z + c_x$, $v = f_y Y / Z + c_y$. $Z$ is the **depth** (how far ahead), not the ray length.

**Haze.** Ball $j$ has middle $m_j$, radius $r_j$, strength $a_j$ and colour. It adds density

$$\sigma_j(P) = a_j \exp\left(-\frac{\|P - m_j\|^2}{2 r_j^2}\right)$$

The density $\sigma$ at $P$ is the sum over balls. The colour at $P$ is the mean of ball colours weighted by $\sigma_j(P)$.

**Ray.** Cut depths `near` to `far` into `slabs` equal slabs. For each slab use density and colour where the ray crosses its **middle depth**. If the ray runs length $\ell$ inside a slab (longer than its thickness for a slanted ray), the slab stops the part $\alpha = 1 - e^{-\sigma \ell}$ of the light reaching it.

The **weight** $w$ of a slab is its $\alpha$ times the share that passed all nearer slabs. Per pixel report:

- colour: sum of $w$ times slab colour, plus `background` times the light that passed every slab;
- opacity: sum of weights;
- mean depth: mean of the middle depths weighted by $w$, or `far` if opacity is below 0.001.

**Write `paint_pixels(lens, R, centre, pixels, near, far, slabs, balls, background)`.** `pixels` is `(n, 2)`; `balls` `(b, 8)`, rows $m_x, m_y, m_z, r, a$, red, green, blue. Return colours `(n, 3)`, opacities `(n,)`, mean depths `(n,)`. Do not change the inputs.
