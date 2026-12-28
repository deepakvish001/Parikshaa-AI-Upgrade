Ek detective board game mein ek card chhupa hai aur `m` clue tokens mez par hain. Ek club ne `n` purane rounds likh rakhe hain: har clue ki value aur kaunsa card chhupa tha. Agle game mein player sirf **do** clues palat sakta hai. Kaunse do? Ek case mein 120 clues ho sakte hain, yaani 7140 jode, aur 3000 se zyada rounds.

Purane rounds ke shares ko chances maano. Clue $X$ aur card $Y$ ke liye **information** bits mein hai

$$I(X; Y) = \sum_{x, y} p(x, y) \cdot \log_2 \frac{p(x, y)}{p(x) \cdot p(y)}$$

jisme sirf wahi jode jode jaate hain jo sach mein aate hain. Do clues ek saath dekhna bas ek bade clue jaisa hai jiski value $(x_a, x_b)$ ka joda hai; uski information $I(X_a, X_b; Y)$ hai.

Clue $a$ pata chalne ke baad bhi clue $b$ kuch jod sakta hai. Sirf wo rounds dekho jahan $X_a = v$ hai, us group ke andar $X_b$ aur $Y$ ki information nikalo, aur groups par average lo, har group ka weight rounds mein uska share:

$$\text{extra} = \sum_v p(X_a = v) \cdot I(X_b; Y \mid X_a = v)$$

**`best_clue_pair(clues, card)` likho.** `clues` `(n, m)` shape ka integer array hai aur `card` `(n,)` shape ka. Wo joda $a < b$ dhoondho jiska $I(X_a, X_b; Y)$ sabse bada ho. Jo jode sabse badi value se `0.000000001` ke andar hain wo barabar maane jaate hain: sabse chhota `a` lo, phir sabse chhota `b`. `a, b, alone_a, alone_b, extra, together` return karo: joda (0 se ginti), $I(X_a; Y)$, $I(X_b; Y)$, $a$ pata hone par $b$ ka extra, aur $I(X_a, X_b; Y)$.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
