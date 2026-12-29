Har ghar se har bus stop tak ki Manhattan distance lautao.

Sadkein sirf daayein-baayein ya upar-neeche chalti hain, to ghar se stop tak chalna `x` ka gap plus `y` ka gap hai:

$$\text{walk} = |x_{home} - x_{stop}| + |y_{home} - y_{stop}|$$

$|x|$ ki lakeeron ka matlab hai "minus sign hata do". $(1, 5)$ se $(4, 3)$ tak chalna $3 + 2 = 5$ km hai.

Jis table me ek list ke har item ki row aur doosri list ke har item ka column ho, use **pairwise table** kehte hain.

**`walk_table(homes, stops)` likho.** `homes` ki shape `(n, 2)` hai: har row ek ghar, pehle `x` phir `y`. `stops` ki shape `(m, 2)` hai.

**Shape `(n, m)` ka array return karo:** row `i`, column `j` me ghar `i` se stop `j` tak ki walk.

`n` aur `m` aksar alag hote hain. Bina Python loop ke karne ki koshish karo. Aas paas ka program cases padhta hai aur table print karta hai.
