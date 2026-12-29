Chi-square score se wo words chuno jinka hona khush (1) ya naakhush (0) reviews se sabse zyada juda hai.

Ek word ke liye, `n` reviews par:

| | happy | unhappy |
|---|---|---|
| has the word | $a$ | $b$ |
| does not have it | $c$ | $d$ |

Review mein word **hai** agar wo use kam se kam ek baar kare. Kisi box ki expected ginti

$$E = \frac{\text{row total} \cdot \text{column total}}{n}$$

aur chaaron boxes par, asli ginti $O$ ke saath:

$$\text{score} = \sum_{\text{4 boxes}} \frac{(O - E)^2}{E}$$

Koi row ya column total 0 ho to score 0.

**`telling_words(X, happy, k)` likho.** `X` `(n, V)` integers hai: `X[i, w]` review `i` mein word `w` kitni baar; `happy` `(n,)`. Scores 9 decimals tak round karo, phir length `k` ke teen arrays return karo: word numbers, scores aur sides. Bada pehle; tie mein **chhota word number**. Side `1` hai jab word wale khush reviews ka hissa naakhush se bada, `-1` chhota, `0` jab score 0. Inputs ko mat badalna.
