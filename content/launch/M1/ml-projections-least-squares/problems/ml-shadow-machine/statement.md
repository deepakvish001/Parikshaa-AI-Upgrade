A photo printer has `k` inks. Every ink is a **column** of `m` numbers: how much it changes each of the `m` dots of a picture. The printer mixes the inks with any amounts $c$ (on paper an amount may also be negative) and makes the picture $A c$, where $A$ is the table of the inks.

A customer's picture $p$ can seldom be made exactly. The printer prints the picture $s = A c$ that is **closest** to it, the one with the smallest $\|p - s\|$. Think of $s$ as the shadow of $p$ on everything the inks can make.

There is one table $P$ of shape `(m, m)`, made from the inks alone, that turns every picture into its shadow:

$$s = P \, p$$

**Write `closest_pictures(inks, wanted)`.** `inks` is a float array of shape `(m, k)` and `wanted` one of shape `(count, m)`, one picture in each **row**. Return two things: the shadows, shape `(count, m)`, in the same order, and the sum of the diagonal of $P$, one number.

No ink can be mixed from the others. But the inks are not at right angles to each other, and `m` can be 12000: the table $P$ alone would then need more than 1 GB.

The program around your function reads the cases and prints the results.
