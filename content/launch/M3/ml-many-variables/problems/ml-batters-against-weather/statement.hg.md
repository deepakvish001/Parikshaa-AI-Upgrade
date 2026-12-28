Ek coach unhi `n` matches ki do tables rakhta hai. `X` mein `p` batters mein se har ek ka ek column hai: har match ke runs. `Y` mein `q` mausam readings mein se har ek ka ek column hai: garmi, nami, hawa wagairah. Kaunsa batter kis mausam ke saath chalta hai, aur kitna kareeb se?

`X` ke column $x$ aur `Y` ke column $y$ ke liye, jinke means $\bar{x}$ aur $\bar{y}$ hain, jawab -1 se 1 tak ka ek number hai jise **Pearson correlation** kehte hain:

$$r = \frac{\sum_{k} (x_k - \bar{x})(y_k - \bar{y})}{\sqrt{\sum_{k} (x_k - \bar{x})^2} \cdot \sqrt{\sum_{k} (y_k - \bar{y})^2}}$$

Sums matches $k$ par chalte hain. 1 ka matlab points bilkul ek chadhti line par hain, -1 ka matlab ek girti line par.

**`match_strength(X, Y)` likho.** `X` `n` by `p` hai aur `Y` `n` by `q`, dono 2-D float arrays. `p` by `q` array return karo: row $i$, column $j$ mein batter $i$ aur mausam reading $j$ ka $r$ hai. Agar kisi column ki saari `n` values barabar hon, to uske baare mein kuch nahi keh sakte, isliye us column wala har $r$ `0` hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
