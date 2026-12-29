Text watermark pakdo: computer chupke se **green** words pasand karta hai, isliye uske text me wo zarurat se zyada hote hain.

Saath wale har word pair $(x, y)$ ke liye ek secret rule batata hai ki $x$ ke baad $y$ green hai ya nahi:

$$(a \cdot x + b \cdot y + c) \bmod m < g$$

Imaandar writer lagbhag $\gamma = g / m$ chance se green marta hai. `words` me `n` word numbers hain, yaani `n - 1` pairs; pair `i` `(words[i], words[i + 1])` hai. Dobara bola phrase kuch naya saabit nahi karta, isliye text ke kisi bhi hisse me **har alag pair ek baar** ginta hai. Hisse me $T$ alag pairs aur unme $G$ green hon, to uska score hai

$$z = \frac{G - \gamma T}{\sqrt{T \cdot \gamma \cdot (1 - \gamma)}}$$

Do cheezein chahiye:

- poore text ke `T`, `G` aur `z`;
- theek `w` lagaataar pairs ka sabse shak wala **stretch**: uske pehle pair ki jagah aur uska `z`. Stretch ke andar do baar aaya pair usme ek baar ginta hai. Stretch se pehle bhi aaya pair phir bhi ginta hai.

Sabse bade `z` wala stretch jeetta hai. `0.000000001` se kam farak wale scores barabar hain, tab pehle shuru hone wala stretch jeetta hai.

**`green_check(words, w, a, b, c, m, g)` likho.** `words` 1-D `int64` array hai, baaki whole numbers. `T`, `G`, `z`, stretch ki shuruaat (0 se) aur uska `z` return karo. `words` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
