Har sawaal ke liye recipes ko unki TF-IDF weight rows ke cosine se rank karo.

`recipes[d, w]` recipe $d$ mein word $w$ ki ginti hai. $N$ recipes mein se $n_w$ mein word $w$ ho, to uski **rarity**

$$r_w = \ln \frac{N + 1}{n_w + 0.5}$$

Jis text mein word $c$ baar ho use weight $\ln(1 + c) \cdot r_w$ milta hai (natural logs). Sawaalon ko bhi waise hi, **usi** $r_w$ se: wo $N$ ya $n_w$ mein nahi gine jaate. Kisi recipe mein na hone wale word ka $n_w = 0$.

$$\cos(q, x) = \frac{\sum_w q_w x_w}{\|q\| \cdot \|x\|}$$

($\|x\|$ squares ke sum ka root). Koi ek row poori zero ho to match 0.

**`search_book(recipes, questions, k)` likho.** `recipes` $(N, V)$, `questions` $(Q, V)$, whole counts. $m$, `k` aur $N$ mein se chhota lekar do $(Q, m)$ arrays return karo: sabse bade match wale recipe numbers, best pehle, aur matches. Compare se pehle matches 9 decimals tak round karo; barabar hon to chhota recipe number pehle. Inputs ko mat badalna.
