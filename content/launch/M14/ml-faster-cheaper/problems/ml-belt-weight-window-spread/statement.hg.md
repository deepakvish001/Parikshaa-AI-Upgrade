Parcel belt ke neeche ek sensor ek ke baad ek reading likhta hai. Uska counter kabhi zero par wapas nahi laaya gaya, isliye readings `1000000` ke aas paas ho sakti hain jabki unka aapas ka farq sau se kam hai. Team is lambi list ke bahut saare hisson ke baare mein poochhti hai.

Position `a` se position `b` tak ke hisse ke liye, **dono shaamil**, jismein $k = b - a + 1$ readings hain:

$$\text{mean} = \frac{1}{k} \sum_{i=a}^{b} x_i \qquad \text{var} = \frac{1}{k} \sum_{i=a}^{b} (x_i - \text{mean})^2$$

Yahan $x_i$ position $i$ ki reading hai, aur positions `0` se gini jaati hain. Dhyan do ki variance ko $k$ se divide karte hain, $k - 1$ se nahi, isliye akeli reading ka variance `0` hai.

**`window_stats(x, a, b)` likho.** `x` `n` readings ka 1-D float array hai; `a` aur `b` length `q` ke 1-D integer arrays hain. Length `q` ke do float arrays return karo: har hisse ka mean aur variance. Inputs ko mat badalna.

150000 readings aur 30000 hisse ho sakte hain, aur ek hissa lagbhag poori list jitna lamba ho sakta hai. Har hisse ko alag se jodna bahut dheema hai, NumPy ke saath bhi.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
