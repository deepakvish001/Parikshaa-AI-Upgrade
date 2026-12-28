Ek school apne bus stops plan kar raha hai. Town ki har sadak ya to left-right jaati hai ya up-down, isliye tirchha koi nahi chal sakta. Ghar se stop tak pehle `x` ka gap chalte hain, phir `y` ka gap:

$$\text{walk} = |x_{home} - x_{stop}| + |y_{home} - y_{stop}|$$

Khadi lines $|\ |$ ka matlab hai "minus sign hata do". $(1, 5)$ se $(4, 3)$ tak walk $3 + 2 = 5$ km hai.

School ko ye **har ghar aur har stop** ke liye chahiye. Aisi table, jisme ek list ki har cheez ki ek row ho aur doosri list ki har cheez ka ek column, **pairwise table** kehlati hai.

**`walk_table(homes, stops)` likho.** `homes` ek array hai, shape `(n, 2)`: ek row mein ek ghar, pehle `x` phir `y`. `stops` ka shape `(m, 2)` hai. Shape `(n, m)` ka array return karo: row `i`, column `j` ka number ghar `i` se stop `j` tak ki walk hai.

`n` aur `m` aksar alag hote hain. Koshish karo ki Python loop na lage. Function ke aas paas ka program cases padhta hai aur table print karta hai.
