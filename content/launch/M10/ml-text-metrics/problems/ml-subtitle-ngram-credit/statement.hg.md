Ek tool film ke subtitles translate karta hai. Har line ke liye hamare paas tool ka **candidate** hai aur logon ke likhe ek ya zyada **references**. Hamein poori film ke liye 0 se 1 tak ka ek score chahiye.

**n-gram** yaani $n$ words ka tukda jo ek doosre ke bagal mein hain. 1 se `top` tak har $n$ ke liye, film ki **saari** lines par:

- $T_n$ candidates ke n-grams ki ginti hai, repeats ke saath. $m$ words ke candidate mein $\max(0, m - n + 1)$ hote hain.
- $M_n$ un n-grams ki ginti hai jinhe credit milta hai. Ek line mein jo n-gram candidate mein $x$ baar hai use $\min(x, y)$ milta hai, jahan $y$ us line ke kisi **ek** reference mein uski **sabse badi** ginti hai. Ise line ke alag alag n-grams par jodo, phir saari lines par.
- $p_n = M_n / T_n$, aur $T_n = 0$ ho to 0.

Chhota candidate bahut aasaani se jeet sakta hai, isliye ek **length penalty** hai. Maan lo $c$ saare candidates ke words ki ginti hai. Har line ke liye wo reference lo jiski lambai candidate ki lambai ke sabse paas hai; do barabar paas hon to **chhoti** lambai lo. $r$ in lambaiyon ka saari lines par jod hai.

$$B = \exp\left(1 - \frac{r}{c}\right) \text{ if } c < r, \quad B = 1 \text{ if } c \ge r$$

Agar $c = 0$ ho to $B = 0$. Score sabko jodta hai, natural logarithm ke saath:

$$S = B \cdot \exp\left(\frac{1}{\text{top}} \sum_{n=1}^{\text{top}} \log p_n\right)$$

**Zero ka niyam:** koi bhi $p_n$ 0 ho to $S = 0$.

**`subtitle_score(candidates, references, top)` likho.** `candidates[i]` words ki list hai, jo khaali ho sakti hai, aur `references[i]` references ki list hai, har ek mein kam se kam ek word. List $p_1, \ldots, p_{\text{top}}$, phir $B$, phir $S$ return karo.
