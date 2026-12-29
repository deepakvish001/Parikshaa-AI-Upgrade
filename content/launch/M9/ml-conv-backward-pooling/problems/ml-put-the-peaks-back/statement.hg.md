Max pooling se chhota karo, rakhi values ko weight do, unhe wahin wapas rakho jahan se aayi, aur gradients nikaalo.

`x` `(C, H, W)` hai, har channel alag.

1. **Shrink.** `k` × `k` window top left se shuru hokar `s` chalti hai, photo se bahar nahi. Wo sabse badi value aur us pixel ki row aur column rakhti hai (tie mein row order mein pehla). `out` `(C, Ho, Wo)` hai, $Ho = ⌊(H - k) / s⌋ + 1$, $Wo = ⌊(W - k) / s⌋ + 1$.
2. **Weight.** $y = out \odot w$, jagah by jagah.
3. **Wapas rakho.** Canvas `u` `(C, H2, W2)` 0 se bhara hai. Windows row order mein, har ek apna `y` yaad rakhi row aur column par likhti hai. Baad wali window pehle wali ke **upar** likhti hai, 0 se bhi. Canvas par wo jagah na ho to number gir jaata hai.

Aage ki layers `u` ke shape ka `gu` wapas bhejti hain: $gu = \partial L / \partial u$.

**`peaks_round_trip(x, w, gu, k, s)` likho.** `u`, `dx` $= \partial L / \partial x$ aur `dw` $= \partial L / \partial w$ return karo. Yaad rakhi jagahein fixed maani jaati hain. `H2`, `W2` `gu` ke shape se aate hain. Inputs ko mat badalna.
