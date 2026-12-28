A drone's 3-D model of a field is not made of walls. It is made of soft balls of coloured haze, thick in the middle and thin outside. You must paint pixels of a photo that a camera would take of this haze.

**The camera** stands at `centre` ($C$), and the rows of the rotation matrix `R` are its right, down and forward directions. `lens` holds `fx, fy, cx, cy`. A place with the camera coordinates $(X, Y, Z) = R\,(P - C)$ is seen at $u = f_x X / Z + c_x$, $v = f_y Y / Z + c_y$. Here $Z$ is the **depth**: how far ahead the place is, not how long the ray to it is.

**The haze.** Ball $j$ has a middle $m_j$, a radius $r_j$, a strength $a_j$ and a colour (red, green, blue). At a place $P$ it adds the density

$$\sigma_j(P) = a_j \exp\left(-\frac{\|P - m_j\|^2}{2 r_j^2}\right)$$

The density $\sigma$ at $P$ is the sum over all balls. The colour at $P$ is the mean of the ball colours, each weighted with its $\sigma_j(P)$.

**The ray.** Cut the depths from `near` to `far` into `slabs` slabs of equal thickness. In each slab take the density and the colour at the place where the pixel's ray crosses the slab's **middle depth**, and use them for the whole slab. If the ray runs a length $\ell$ inside the slab, the slab stops the part $\alpha = 1 - e^{-\sigma \ell}$ of the light that reaches it, and lets the rest pass on. A slanted ray runs longer in a slab than the slab is thick.

The **weight** $w$ of a slab is the part of the pixel's light that is stopped there: its $\alpha$ times the share that passed all slabs nearer to the camera. For each pixel report:

- the colour: the sum of $w$ times the slab's colour, plus `background` times the light that passed every slab;
- the opacity: the sum of the weights;
- the mean depth: the mean of the slabs' middle depths weighted with $w$, or `far` if the opacity is below 0.001.

**Write `paint_pixels(lens, R, centre, pixels, near, far, slabs, balls, background)`.** `pixels` has shape `(n, 2)`; `balls` has shape `(b, 8)`, each row $m_x, m_y, m_z, r, a$, red, green, blue. Return the colours, shape `(n, 3)`, the opacities, shape `(n,)`, and the mean depths, shape `(n,)`. Do not change the inputs.
