Find the nearest old message for each new one while working out as few distances as possible, using bundles with a centre and radius.

Each message is a row of `d` counts. Bundle $b$ (of `B`) has a **centre** $c_b$ and a whole-number **radius** $R_b$: every message $x$ in it satisfies

$$\|x - c_b\| \le R_b$$

where $\|\cdot\|$ is Euclidean length. The radius may be larger than needed, and a bundle may be empty. For a new message $q$ the **floor** of bundle $b$ is

$$f_b = \max(0,\ \|q - c_b\| - R_b)$$

The search for one $q$:

1. Work out the distance from $q$ to all `B` centres. This costs `B` distances.
2. Go through the bundles in order of rising floor; equal floors go by the smaller bundle number.
3. If the floor of the next bundle is **larger** than the distance to the best message so far, stop: this and all later bundles stay shut. Otherwise open it and work out the distance from $q$ to **each** message in it; an empty bundle costs nothing.

The best message has the smallest distance; among equally near ones, the smallest index.

**Write `open_few_bundles(X, bundle, C, R, Q)`.** `X` has shape `(n, d)`, `bundle` length `n` (each message's bundle), `C` shape `(B, d)`, `R` length `B`, `Q` shape `(m, d)`; all integer arrays. **Return three arrays** of length `m`: the index of the nearest message, its distance, and the number of distances worked out, centres included. Do not change the inputs.
