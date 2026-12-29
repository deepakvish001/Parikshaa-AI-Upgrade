Bahut chaude, bahut gehre `tanh` network ke liye wo weight variance dhoondho jo signal ke gaayab hone aur phatne ke beech ki line par ho.

Weights ka mean 0, aur **variance** $w$ hai; biases ka mean 0 aur variance $b$. $Z$ standard normal hai aur $\mathbb{E}$ us par mean.

**Level.** `tanh` mein jaane wali values ka variance layer by layer aise badalta hai

$$q_{l+1} = w \cdot \mathbb{E}\left[\tanh(\sqrt{q_l}\, Z)^2\right] + b, \qquad q_0 = 1$$

aur $q^{*}$ par tik jaata hai, anginat layers ke baad ki limit. Wo 0 bhi ho sakta hai.

**Slope.** Us level par har layer do inputs ke beech ke chhote gap ke square ko isse multiply karti hai

$$\chi = w \cdot \mathbb{E}\left[\tanh'(\sqrt{q^*}\, Z)^2\right], \qquad \tanh'(u) = 1 - \tanh(u)^2$$

$\chi < 1$ par gap mar jaata hai aur $\chi > 1$ par badhta hai. Number $r = \ln \chi$ (natural log) speed batata hai: signal lagbhag $1 / |r|$ layers jeeta hai.

**`find_edge(b, w)` likho.** `b` aur `w` same length ke 1-D float arrays hain; dono ki entry `i` ek sawaal hai. Do arrays return karo:

- **edge**: wo weight variance jahan bias variance `b[i]` ke saath $\chi$ theek 1 ho. Theek ek hi hota hai; `b[i] = 0` par wo `1` hai. Ye `w[i]` par depend nahi karta;
- weight variance `w[i]` aur bias variance `b[i]` wale network ka **rate** $r$.

Inputs ko mat badalna. $Z$ par mean ka closed form nahi hai, to use numerically nikaalo, checker ke liye kaafi precise. Kuch points kaafi nahi: oonche level par slope ek patli spike hai.
