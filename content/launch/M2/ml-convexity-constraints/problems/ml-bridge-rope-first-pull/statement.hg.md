Nadi ke upar khuli latki rassi ek katori banati hai: baayein se daayein chalo to wo pehle tezi se girti hai, phir dheere, phir chadhti hai, aur **uska slope kabhi nahi girta**. Aisi shape ko **convex** kehte hain. Agar kisi jagah koi cheez rassi ko upar kheenchti hai, to wahan slope gir jaata hai.

Workers ne rassi ko `n` jagah naapa. Jagah $i$ ek khambe se $x_i$ doori par hai, aur wahan rassi ki height $y_i$ hai. Jagahein baayein se daayein hain, par unke beech ke gap **barabar nahi** hain. Jagah $i$ se jagah $i+1$ tak ke tukde ka slope hai

$$s_i = \frac{y_{i+1} - y_i}{x_{i+1} - x_i}$$

Jagah $i$ **kheenchi hui** hai jab uske baad ka slope pehle ke slope se $10^{-9}$ se zyada kam ho: $s_i < s_{i-1} - 10^{-9}$. Ye chhota number sirf rounding ke liye hai: barabar slopes ka matlab seedha tukda hai, aur wo chalta hai. Pehli aur aakhri jagah ke ek hi taraf slope hai, isliye wo kabhi kheenchi hui nahi hoti.

**`first_pull(x, y)` likho.** `x` aur `y` 1-D float arrays hain, length `n`, aur `x` hamesha badhta hai. Do values return karo: **pehli** kheenchi hui jagah ka index, 0 se ginkar, aur wahan slope kitna gira, $s_{i-1} - s_i$. Agar koi jagah kheenchi hui nahi hai, to `-1` aur `0` return karo.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
