Ek block-printing workshop har print ko `k` numbers ke chhote **code** ki tarah rakhta hai. Decoder kisi bhi code ko wapas `d` pixels mein badal deta hai. Naye print banane ke liye workshop ek code se doosre code tak chalta hai aur har step ko decode karta hai.

Codes ka ek pair $a$ aur $b$ lo, aur time $s$, jo 0 se 1 tak barabar doori ki `m` values leta hai, dono sire shaamil. Do tarah ki sair hai.

**Seedhi sair:** $z(s) = (1 - s)\,a + s\,b$

**Arc wali sair**, jahan $\theta$ codes $a$ aur $b$ ke beech ka angle hai, radians mein, 0 se $\pi$ tak:

$$z(s) = \frac{\sin((1 - s)\,\theta)}{\sin\theta}\,a + \frac{\sin(s\,\theta)}{\sin\theta}\,b$$

Is formula mein codes apni asli lambai rakhte hain. Kuch pairs mein arc kaam nahi aata: jab $a$ ya $b$ poora zero ho, ya jab $|\cos\theta| > 0.9995$ ho (disha lagbhag wahi ya lagbhag ulti). Aise pair ki arc wali sair seedhi sair jaisi hi hai.

Decoder $x = \sigma(z W + c)$ hai, jahan har pixel par $\sigma(u) = 1 / (1 + e^{-u})$ lagta hai. Yahan $z$ `k` numbers ki ek row hai.

**`walk_prints(A, B, W, c, m)` likho.** `A` aur `B` ki shape `(n, k)` hai: dono ki row `i` milkar pair `i` banati hai. `W` ki shape `(k, d)` hai aur `c` ki `(d,)`. Shape `(n, m, d)` ke do arrays return karo: pehle seedhi sair ke decoded prints, phir arc wali sair ke. Inputs ko mat badalna.
