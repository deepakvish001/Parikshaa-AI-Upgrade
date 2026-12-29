Find which input tokens reach the **last** token through stacked layers of dilated attention, and with what share.

A layer **skips**: with `seats` 3 and `gap` 4, a token listens to itself, to the token 4 places before and to the token 8 places before. Several such layers are stacked, each with its own `seats` and `gap`.

All weights are made equal. In a layer with $k$ seats and gap $g$, the new vector of token $i$ is the plain mean of the old vectors at the places

$$i, \; i - g, \; i - 2g, \; \dots, \; i - (k-1)g$$

that are **0 or more**. Places before the text do not exist and are not counted in the mean. There are no other parts: no residual path, no other layers.

Layer 0 reads the input tokens $x_0, \dots, x_{n-1}$, layer 1 reads what layer 0 gave, and so on. At the end the vector of the last token can be written as

$$y = \sum_{j=0}^{n-1} c_j x_j, \qquad \sum_{j=0}^{n-1} c_j = 1$$

**Write `who_is_heard(n, seats, gaps)`.** `seats` and `gaps` are 1-D integer arrays, one number a layer, layer 0 first. **Return two things:** how many input tokens have $c_j > 0$, and an array of the `n` shares $100 \cdot c_j$ in percent.
