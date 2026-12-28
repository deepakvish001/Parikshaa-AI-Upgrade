Ek bahut chaudi aur bahut deep network lo jisme har layer ke baad `tanh` hai. Uske weights mean 0 wale random numbers se shuru hote hain, aur unka size **weight variance** $w$ batata hai. Biases mean 0 aur variance $b$ se shuru hote hain.

Do lagbhag ek jaise inputs usme bhejo. Chhote weights ke saath unka gap mit jaata hai: deep layers ko pata hi nahi rehta ki kaunsa input aaya tha. Bade weights ke saath gap badhta jaata hai, jab tak dono shor jaise na dikhen. Sirf in dono ke beech ki edge par signal, aur gradient bhi, gehraai tak jaata hai.

Bahut chaudi network mein ye bina random numbers ke nikala ja sakta hai. Maano $Z$ standard normal distribution ka ek number hai aur $\mathbb{E}$ us par mean hai.

**Level.** `tanh` mein jaane wali values ka variance layer dar layer aise badalta hai:

$$q_{l+1} = w \cdot \mathbb{E}\left[\tanh(\sqrt{q_l}\, Z)^2\right] + b, \qquad q_0 = 1$$

aur ek level $q^{*}$ par tik jaata hai, yaani anginat layers ke baad ki limit. Wo 0 bhi ho sakta hai.

**Slope.** Us level par har layer ek nanhe gap ke square ko isse multiply karti hai:

$$\chi = w \cdot \mathbb{E}\left[\tanh'(\sqrt{q^*}\, Z)^2\right], \qquad \tanh'(u) = 1 - \tanh(u)^2$$

Gap $\chi < 1$ par mit jaata hai aur $\chi > 1$ par badhta hai. Number $r = \ln \chi$ (natural logarithm) batata hai kitni tezi se: signal lagbhag $1 / |r|$ layers tak zinda rehta hai.

**`find_edge(b, w)` likho.** `b` aur `w` barabar length ke 1-D float arrays hain; dono ki entry `i` ek sawaal hai. Do arrays return karo:

- **edge**: wo weight variance jis par $\chi$ theek 1 hota hai jab bias variance `b[i]` ho. Aisa hamesha ek hi hota hai, aur `b[i] = 0` ke liye wo `1` hai. Wo `w[i]` par depend nahi karta;
- **rate** $r$, us network ka jiska weight variance `w[i]` aur bias variance `b[i]` hai.

Inputs ko mat badalna. $Z$ par mean ka yahan koi seedha formula nahi hai, isliye use numbers mein nikalna padega, itna sahi ki checker maan le. Thode se points kaafi nahi: unche level par slope ek patli nok jaisa hota hai.
