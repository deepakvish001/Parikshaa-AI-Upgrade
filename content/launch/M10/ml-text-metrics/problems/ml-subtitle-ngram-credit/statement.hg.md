Translated subtitle lines wali poori film ke liye 0 se 1 tak ka ek BLEU score nikaalo. Har line ke liye tool ka **candidate** aur logon ke likhe ek ya zyada **references** hain.

**n-gram** $n$ saath saath wale shabdon ka tukda hai. 1 se `top` tak ke har $n$ ke liye, film ki **saari** lines par:

- $T_n$ candidates me n-grams ki ginti hai, repeats samet. $m$ shabdon wale candidate me $\max(0, m - n + 1)$ hote hain.
- $M_n$ unki ginti hai jinhe credit milta hai. Ek line me jo n-gram candidate me $x$ baar hai, use $\min(x, y)$ credit milta hai, jahan $y$ us line ke kisi **ek** reference me uske aane ki **sabse badi** ginti hai. Line ke alag n-grams par ise jodo, phir saari lines par.
- $p_n = M_n / T_n$, ya 0 agar $T_n = 0$.

Chhota candidate aasaani se jeet sakta hai, isliye **length penalty** hai. $c$ saare candidates ke shabdon ki ginti hai. Har line me wo reference lo jiski length candidate ki length ke sabse paas hai; do barabar paas hon to **chhoti** length. $r$ in lengths ka saari lines par sum hai.

$$B = \exp\left(1 - \frac{r}{c}\right) \text{ if } c < r, \quad B = 1 \text{ if } c \ge r$$

Agar $c = 0$, to $B = 0$. Score sab kuch jodta hai, natural logarithm ke saath:

$$S = B \cdot \exp\left(\frac{1}{\text{top}} \sum_{n=1}^{\text{top}} \log p_n\right)$$

**Zero rule:** koi bhi $p_n$ 0 ho to $S = 0$.

**`subtitle_score(candidates, references, top)` likho.** `candidates[i]` shabdon ki list hai, khaali bhi ho sakti hai, aur `references[i]` references ki list, har ek me kam se kam ek shabd. $p_1, \ldots, p_{\text{top}}$ ki list, phir $B$, phir $S$ return karo.
