`n` ghar ek row me hain, aur ghar `i` (1 se gin kar) `h[i]` centimetre uncha hai. **Run** matlab ghar `l` se ghar `r` tak ke lagaatar ghar. Uski cost hai

`cost(l, r) = (the tallest h[i] with l ≤ i ≤ r) × (r - l + 1)`.

**Sabse lambi aisi run ki lambai aur uska pehla ghar print karo jiski cost zyada se zyada `B` ho.** Utni lambi kai runs hon to **sabse left** wali print karo. Ek ghar ki cost bhi `B` se zyada ho to `0 0` print karo.

Jaise `B = 12` aur heights `6 2 3 1 4 2 1` me run `2 3 1` (ghar 2 se 4) ki cost `3 × 3 = 9` hai. 4 gharon ki har run ki cost 12 se zyada hai, isliye jawab `3 2` hai.

`longestRun(h, B)` function likho (Python aur C me: `longest_run`) jo lambai aur start lautaaye. `200000` gharon tak, har start try karke right me chalna lagbhag `2 · 10^10` steps le sakta hai.
