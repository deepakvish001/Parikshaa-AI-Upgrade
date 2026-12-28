Ek camera relay race dekhta hai aur use wo thode se frames mark karne hain jahan baton girta hai. Lagbhag har frame aasaan aur khaali hai. Ek ki cost na ke barabar hai, lekin hazaaron milkar un thode zaroori frames ko duba dete hain. Isliye jis frame ko model pehle se sahi pakadta hai, uski cost hum kam kar dete hain.

Frame ka logit $z$ aur sach $y$ (1: baton girta hai, 0: nahi girta) ho, to $\sigma(z) = 1 / (1 + \exp(-z))$ lo, aur $r$ wo chance hai jo model **sahi** jawab ko deta hai: $y = 1$ ho to $r = \sigma(z)$, aur $y = 0$ ho to $r = 1 - \sigma(z)$. Frame ki cost hai

$$\ell = a_y \cdot (1 - r)^{g} \cdot (-\log r)$$

Power $g \ge 0$ hi `focus` hai. Factor $a_y$, $y = 1$ par `share` hai aur $y = 0$ par `1 - share`. $g = 0$ ho to beech wala factor har frame ke liye 1 hai.

Batch ka loss saare frames ke $\ell$ ka sum hai, **$y = 1$ wale frames ki ginti** se divide kiya hua, ya 1 se agar aisa koi frame na ho.

**`hard_first_loss(z, y, focus, share)` likho.** `z` 1-D float array hai aur `y` 0 aur 1 ka 1-D array. Batch ka loss return karo aur `z` ke shape ka ek array, jisme har logit ke liye us loss ka slope ho. Factor $(1 - r)^g$ bhi $z$ ke saath badalta hai, isliye wo bhi slope ka hissa hai. Logits size mein 1000 tak jaate hain: har jawab finite number rehna chahiye. Inputs ko mat badalna.
