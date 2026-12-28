A phone keeps old SMS in `B` bundles. Each message is a row of `d` counts. A bundle $b$ has a **centre** $c_b$ and a whole number $R_b$, its **radius**: every message $x$ in the bundle lies within that distance of the centre,

$$\|x - c_b\| \le R_b$$

where $\|\cdot\|$ is the Euclidean length. The radius may be larger than needed, and a bundle may be empty.

For a new message $q$ we want the nearest old message, but we pay for every distance we work out. No message of bundle $b$ can be nearer to $q$ than its **floor**:

$$f_b = \max(0,\ \|q - c_b\| - R_b)$$

The search for one $q$:

1. Work out the distance from $q$ to all `B` centres. This costs `B` distances.
2. Go through the bundles in order of rising floor; equal floors go by the smaller bundle number.
3. If the floor of the next bundle is **larger** than the distance to the best message so far, stop: this bundle and all later ones stay shut. Otherwise open it and work out the distance from $q$ to **each** message in it; an empty bundle costs nothing.

The best message is the one with the smallest distance, and among equally near ones the one with the smallest index.

**Write `open_few_bundles(X, bundle, C, R, Q)`.** `X` has shape `(n, d)`, `bundle` length `n` (the bundle of each message), `C` shape `(B, d)`, `R` length `B` and `Q` shape `(m, d)`; all are integer arrays. Return three arrays of length `m`: the index of the nearest message, its distance, and the number of distances worked out, centres included. Do not change the inputs.
