Kai radio stations log rakhte hain. Har ghante wo mausam ka prakar $X$ aur static shor ka level $Y$ likhte hain. Har station ke liye counts ki ek table hai: mausam ke har prakar ki ek **row**, static ke har level ka ek **column**.

Station ki table ko uske apne total se bhaag do to shares $p(x, y)$ milte hain. Akele mausam $x$ ka share $p(x)$ uski row ka sum hai; $p(y)$ apne column ka sum hai. Shares ki list ki **entropy**, bits mein, 0 se upar ke shares par $p \log_2 \frac{1}{p}$ ka sum hai.

- $H(X, Y)$ table ke saare cells ki ek saath entropy hai.
- $H(X)$ row shares ki entropy hai, $H(Y)$ column shares ki.
- $H(Y \mid X)$ wo hai jo mausam pata hone par bhi static ke baare mein pata nahi: har row ke andar ki entropy (row ko uske apne sum se bhaag dekar), aur row shares ke weight se uska average.

$$H(Y \mid X) = \sum_{x:\ p(x) > 0} p(x) \sum_{y:\ p(x, y) > 0} \frac{p(x, y)}{p(x)} \log_2 \frac{p(x)}{p(x, y)}$$

- $H(X \mid Y)$ wahi hai, bas rows ki jagah columns: static pata ho tab mausam.

**`five_entropies(T)` likho.** `T` shape `(s, r, c)` ka poore numbers ka array hai: stations, mausam ke prakar, static ke levels. Shape `(s, 5)` ka float array return karo jismein har station ke $H(X,Y)$, $H(X)$, $H(Y)$, $H(Y \mid X)$, $H(X \mid Y)$ isi kram mein hon. Table ki koi row ya column poora 0 ho sakta hai: wo kuch nahi jodta. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
