Yes/no predictions ke batch ka focal loss aur uske slopes nikaalo. Jin frames ko model pehle se sahi pakadta hai, ye unki cost kam kar deta hai.

**`hard_first_loss(z, y, focus, share)` likho.**

- `z`: logits ka 1-D float array, har frame ka ek.
- `y`: 0 aur 1 ka 1-D array, sach.
- `focus`: power $g \ge 0$.
- `share`: $y = 1$ wale frames ka weight.

$\sigma(z) = 1 / (1 + \exp(-z))$ lo, aur $r$ wo chance hai jo **sahi** jawab ko mila: $y = 1$ ho to $r = \sigma(z)$, aur $y = 0$ ho to $r = 1 - \sigma(z)$. Frame ki cost hai

$$\ell = a_y \cdot (1 - r)^{g} \cdot (-\log r)$$

Yahan $a_y$, $y = 1$ par `share` hai aur $y = 0$ par `1 - share`. $g = 0$ ho to beech wala factor har frame ke liye 1 hai.

Batch ka loss saare frames ke $\ell$ ka sum hai, **$y = 1$ wale frames ki ginti** se divide kiya hua, ya 1 se agar aisa koi frame na ho.

**Return karo** loss, aur `z` ke shape ka array jisme har logit ke liye us loss ka slope ho. Factor $(1 - r)^g$ bhi $z$ ke saath badalta hai, isliye wo slope ka hissa hai. Logits size mein 1000 tak jaate hain: har jawab finite rehna chahiye. Inputs ko mat badalna.
