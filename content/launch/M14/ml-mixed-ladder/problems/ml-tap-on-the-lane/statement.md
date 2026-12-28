A straight lane gets **one water tap**. House $i$ stands at position $b_i$ and fetches $w_i$ buckets a day, so a tap at $x$ costs this house $w_i |x - b_i|$ steps of carrying.

The main pipe ends at position $a$. The farther the tap is from it, the more the digging costs, and this grows with the square of the distance. The number $c$ says how strong this is.

$$\text{cost}(x) = \sum_{i=1}^{n} w_i |x - b_i| + \frac{c}{2} (x - a)^2$$

**Write `tap_spot(b, w, a, c)`.** `b` and `w` are 1-D float arrays of length `n`, in no special order. Return the place `x` with the smallest cost, and that cost. The tap may stand **at any real position**, also between two houses or outside all of them. Two houses may share a position.

Since $c$ is above 0, there is always exactly one best place. Do not change the inputs.
