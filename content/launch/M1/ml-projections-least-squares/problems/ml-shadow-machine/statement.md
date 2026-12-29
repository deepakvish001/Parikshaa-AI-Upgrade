Project every picture onto the column space of the ink table, and give the trace of the projection matrix.

`A` (`inks`) has one ink per **column**: how much it changes each of `m` dots. With any amounts $c$, also negative, the printer makes $A c$. For a picture $p$ it prints the $s = A c$ **closest** to it, with the smallest $\|p - s\|$.

There is one `(m, m)` table $P$, made from the inks alone, with

$$s = P p$$

**Write `closest_pictures(inks, wanted)`.** `inks` is a float array of shape `(m, k)` and `wanted` of shape `(count, m)`, one picture per **row**.

**Return two things:** the closest pictures, shape `(count, m)`, in the same order, and the sum of the diagonal of $P$, one number.

No ink can be mixed from the others, but the inks are not at right angles. `m` can be 12000: $P$ alone would then need more than 1 GB.

The surrounding program reads the cases and prints the results.
