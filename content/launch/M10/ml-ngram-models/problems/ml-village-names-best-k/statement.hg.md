Letter bigram model ki add-k smoothing ke liye best $k$ nikaalo. Ye model batata hai ki kis letter ke baad kaunsa aata hai, aur har count me chhota $k$ joda jaata hai taaki koi pair namumkin na ho.

- Naamon me `a` se `z` tak ke letters hain.
- Har naam ke pehle start mark aur baad me end mark lagta hai: `rao` se pairs milte hain (start, r), (r, a), (a, o), (o, end).
- Kisi bhi letter ya start mark ke baad **27** cheezein aa sakti hain: 26 letters aur end mark.

$C_{ab}$ `train` naamon ke un pairs ki ginti hai jinme $a$ ke theek baad $b$ aata hai, aur $T_a$ saare $b$ par $C_{ab}$ ka sum hai. Diye gaye $k$ ke liye

$$p(b \mid a) = \frac{C_{ab} + k}{T_a + 27 k}$$

aur neeche wala hissa 0 ho to $p = 0$. $k$ ka score `dev` naamon par uski perplexity hai. $p_1, \dots, p_M$ saare `dev` naamon ke saare $M$ pairs ki probabilities hon, to

$$\text{score}(k) = \exp\left(-\frac{1}{M} \sum_{i=1}^{M} \ln p_i\right)$$

Inme se ek bhi $p_i$ 0 ho to score infinity hai.

**`best_k(train, dev, ks)` likho.** `train` aur `dev` strings ki lists hain, `ks` 1-D float array hai. Best $k$ return karo aur ek 1-D array jisme har `ks[i]` ka score diye gaye order me ho. Best $k$ ka score sabse kam hota hai. Jo scores sabse kam score se, uske $10^{-9}$ guna tak hi, upar hain, wo uske barabar maane jaate hain: unme se, aur jab saare scores infinity hon tab bhi, **sabse chhota** $k$ return karo.

`train` khaali ho sakta hai; `dev` me kam se kam ek naam hai. Function ke aas paas ka program cases padhta hai aur result print karta hai.
