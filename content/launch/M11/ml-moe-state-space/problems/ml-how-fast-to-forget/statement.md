Run a state space layer in which each word itself decides how strongly it is written, how the memory is read, and how fast old things fade.

The layer reads `n` words, each a row of `d` numbers, one per **channel**. For every channel it keeps `N` memory numbers, so its memory is a table $H$ of shape (d, N), all zeros at the start. For word $x$ (a column of `d` numbers) it first works out

$$\Delta = \log(1 + \exp(G x + g)), \quad B = U x, \quad C = R x$$

with the natural logarithm, number by number. $\Delta$ holds `d` positive **step sizes**, one per channel. $B$ and $C$ hold `N` numbers each. Then, for every channel $i$ and every memory place $j$, in this order:

$$H_{ij} \leftarrow \exp(-\Delta_i P_{ij})\, H_{ij} + \Delta_i B_j x_i$$

$$y_i = \sum_j C_j H_{ij} + D_i x_i$$

The output $y$ uses the memory **after** the word has been written. $P$ holds the fading rates; a rate of 0 means that nothing fades.

**Write `read_with_gate(X, G, g, U, R, P, D)`.** The shapes are `X` (n, d), `G` (d, d), `g` (d,), `U` (N, d), `R` (N, d), `P` (d, N) and `D` (d,). **Return two arrays:** the outputs, shape (n, d), and the memory after the last word, shape (d, N). Do not change the inputs.

The numbers in $G x + g$ may be as large as 6000 or as small as -6000. The answers are still ordinary numbers.
