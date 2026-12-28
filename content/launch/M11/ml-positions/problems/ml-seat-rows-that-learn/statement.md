A model can learn what each place in a text means. It keeps a table `P` with one row of `d` numbers for each **seat** (place) 0, 1, 2, ..., and training changes these rows like any other weights.

A batch holds `B` texts, each stored with `T` places. A short text is filled up with **padding**, which are empty places, **on its left**. The array `real` says which places hold a real token: 1 for real, 0 for padding. The first real token of a text sits on seat 0, the next on seat 1, and so on, wherever the padding ends. Padding has no seat.

**Forward.** A real token on seat `s` gets row `s` of `P` added to its vector. Padding keeps its vector as it is.

$$H_{b,t} = E_{b,t} + P_{s(b,t)} \quad \text{for a real token}$$

**Backward.** You are given `G`, the gradient of the loss with respect to `H` (how much the loss changes with each number of `H`). The gradient of row `r` is the sum of `G` over **all** real tokens of the batch that sit on seat `r`:

$$D_r = \sum_{b,t\,:\,s(b,t) = r} G_{b,t}$$

A row that nobody uses has gradient 0. `G` can hold numbers on padding places too; they must not count.

**Write `add_seats(E, real, P, G)`.** `E` and `G` are float64 of shape `(B, T, d)`, `real` is int64 of shape `(B, T)`, `P` is float64 of shape `(L, d)`, and `L` is enough for the longest text. Return `H`, shape `(B, T, d)`, and `D`, shape `(L, d)`. Do not change the inputs.

The program around your function reads the cases and prints the results.
