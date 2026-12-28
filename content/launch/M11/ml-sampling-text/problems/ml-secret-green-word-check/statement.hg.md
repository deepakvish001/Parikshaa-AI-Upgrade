Word game khelne wala computer apne texts mein ek chhupa nishaan chhodta hai. Paas paas ke har do words $(x, y)$ ke liye ek secret rule batata hai ki $x$ ke baad $y$ **green** hai ya nahi:

$$(a \cdot x + b \cdot y + c) \bmod m < g$$

Sachcha likhne wala lagbhag $\gamma = g / m$ chance se green par aata hai. Computer green words pasand karta hai, isliye uske texts mein wo zyada hote hain.

`words` mein `n` word numbers hain, isliye `n - 1` pairs hain; pair `i` hai `(words[i], words[i + 1])`. Dobara boli gayi baat kuch naya saabit nahi karti, isliye text ke kisi bhi hisse mein **har alag pair ek hi baar gina jaata hai**. Agar ek hisse mein $T$ alag pairs hain aur unme $G$ green hain, to uska score ye hai:

$$z = \frac{G - \gamma T}{\sqrt{T \cdot \gamma \cdot (1 - \gamma)}}$$

Do cheezein poochhi hain:

- poore text ke `T`, `G` aur `z`;
- lagataar theek `w` pairs ka sabse shak wala **stretch**: uske pehle pair ki jagah aur uska `z`. Jo pair stretch ke andar do baar aaye wo usme ek baar gina jaata hai. Jo pair stretch se pehle bhi aaya tha, wo phir bhi gina jaata hai.

Sabse bade `z` wala stretch jeetta hai. Jin scores ka farq `0.000000001` se kam ho wo barabar hain, aur tab pehle shuru hone wala stretch jeetta hai.

**`green_check(words, w, a, b, c, m, g)` likho.** `words` 1-D `int64` array hai, baaki poore numbers hain. `T`, `G`, `z`, stretch ki shuruaat (0 se ginti) aur uska `z` return karo. `words` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
