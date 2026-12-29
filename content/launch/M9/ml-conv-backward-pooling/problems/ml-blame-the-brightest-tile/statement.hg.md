Max pooling karo aur har window ka gradient us ek pixel ko wapas bhejo jise usne rakha.

`x` `(C, H, W)` hai, har channel alag. `k` × `k` window top left se shuru hokar `s` pixels chalti hai, photo se bahar nahi. `out` `(C, Ho, Wo)` hai jahan

$$Ho = ⌊(H - k) / s⌋ + 1, \qquad Wo = ⌊(W - k) / s⌋ + 1$$

Aage ki layers `out` ke shape ka `g` wapas bhejti hain: $g = \partial L / \partial out$. Window apna `g` us **ek** pixel ko deti hai jise usne rakha. Barabar maxima mein usne **row order mein pehla** (chhoti row, phir column) rakha. Kai windows ka rakha pixel **sum** paata hai. Baaki pixels ko 0.

**`blame_brightest(x, g, k, s)` likho.** `x`, `g` float arrays hain. `out` aur `x` ke shape ka `dx` return karo. Inputs ko mat badalna.
