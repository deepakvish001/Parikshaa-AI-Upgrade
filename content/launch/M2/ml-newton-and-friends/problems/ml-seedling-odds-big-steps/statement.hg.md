Pahadi khet par hum har paudhe ke kuch numbers likhte hain, aur ye bhi ki wo bacha ($y_i = 1$) ya nahi ($y_i = 0$). Row $x_i$ mein paudhe $i$ ke numbers hain. Weight vector $w$ use score $z_i = x_i \cdot w$ deta hai aur bachne ka chance $p_i = 1 / (1 + e^{-z_i})$. Loss saari rows ko jodta hai aur weights ko chhota rakhta hai:

$$L(w) = \sum_{i=1}^{n} \left( \log(1 + e^{z_i}) - y_i z_i \right) + \frac{\lambda}{2} \|w\|^2$$

`log` natural logarithm hai aur $\lambda > 0$ hi `lam` hai. Humein sau-sau chhote steps nahi chahiye. Abhi ke $w$ par hum aisa katora banate hain jiski unchai, slopes $g$ aur second derivatives ki table $H$ wahi hai jo $L$ ki hai, aur seedhe us katore ke sabse neeche wale point par kood jaate hain. Chhalaang $s$ equations ke ek system se milti hai:

$$w_{\text{new}} = w + s, \quad H s = -g$$

Starter mein iska program hai. Wo **galat** hai:

- Ek row jisme akela number 1 hai, label 1 aur `lam = 1`: haath se ek step $w = 0.4$ deta hai. Program $1$ deta hai.
- Jab columns rows se zyada hote hain to wo error dekar rukta hai, ya weights bahut bade ho jaate hain.
- Jin kheton ki rows mein bade numbers hain, wahan kuch losses `inf` ya `nan` print hote hain, jabki asli loss ek aam number hai.

**`fit_odds(X, y, lam, steps)` ko theek karo.** `X` ka shape `(n, d)` hai, `y` ka shape `(n,)` hai aur usme 0 aur 1 hain. $w = 0$ se shuru karo aur theek `steps` poori chhalaangein lagao, chahe kisi chhalaang se loss badh jaaye. Aakhri `w` return karo, shape `(d,)`, aur `steps + 1` losses ka array: shuru ka $L$ aur har chhalaang ke baad ka. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
