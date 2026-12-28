Ek ferry company ek island tak kai routes chalati hai. Har saal passengers badhte hain, aur bheed wale mahine **usi anupaat mein** badhte hain: tyohaar ka mahina hamesha "aam mahine ka lagbhag 1.4 guna" hota hai. Company ko har route ke agle mahine chahiye.

Ek route ke liye $y_t$ mahine $t$ ke passengers hain, mahine 0 se shuru, aur $m$ season ki lambai hai. Teen cheezein rakhi jaati hain: level $l$, trend $b$ (har mahine ki badhat) aur $m$ season factors $S_0, \ldots, S_{m-1}$. Mahina $t$ jagah $t \bmod m$ ka factor leta hai.

**Shuruaat.** $A$ pehle $m$ mahinon ka mean hai aur $B$ agle $m$ mahinon ka mean:

$$l = A, \quad b = \frac{B - A}{m}, \quad S_i = \frac{y_i}{A}$$

**Har mahine** $t = m, m+1, \ldots, n-1$, isi kram mein, $i = t \bmod m$ ke saath. Prime wali values nayi hain:

$$\hat{y}_t = (l + b) \cdot S_i$$

$$l' = \alpha \cdot \frac{y_t}{S_i} + (1 - \alpha)(l + b)$$

$$b' = \beta \cdot (l' - l) + (1 - \beta) \cdot b$$

$$S_i' = \gamma \cdot \frac{y_t}{l'} + (1 - \gamma) \cdot S_i$$

$\hat{y}_t$ wo andaza hai jo mahina $t$ dekhne se pehle lagaya gaya; $\alpha, \beta, \gamma$ batate hain ki har hissa kitni tezi se seekhta hai.

**Aakhri mahine ke baad**, $h$ mahine aage ka andaza, $h = 1, 2, \ldots$, ye hai

$$\hat{y}_{n-1+h} = (l + h \cdot b) \cdot S_{(n-1+h) \bmod m}$$

**`season_ahead(counts, m, alpha, beta, gamma, steps)` likho.** `counts` 2-D float array hai, har route ki ek row aur har mahine ka ek column. Har route ka apna level, trend aur factors hain. Do float arrays return karo:

- `ahead`, shape `(routes, steps)`: agle `steps` mahinon ke andaze. Inhe round mat karna, aur 0 se neeche ka andaza waisa hi chhodna;
- `miss`, shape `(routes,)`: mahine $t = m, \ldots, n-1$ par $|y_t - \hat{y}_t|$ ka mean.

Input ko mat badalna.
