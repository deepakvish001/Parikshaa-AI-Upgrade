Ek map office ke paas gaon ke naamon ki list hai aur use aisa model chahiye jo jaane ki kis letter ke baad kaunsa letter aata hai. Naye naam mein aisa letter pair ho sakta hai jo list mein kabhi nahi tha, aur seedha share us naam ko namumkin kahega. Isliye har count mein ek chhota number $k$ jodte hain. $k$ kitna bada ho? Ye alag rakhe gaye naam batayenge.

Naamon mein `a` se `z` tak ke letters hain. Har naam ko pehle start mark aur baad mein end mark ke saath padhte hain: `rao` se pairs milte hain (start, r), (r, a), (a, o), (o, end). Kisi bhi letter ya start mark ke baad **27** cheezein aa sakti hain: 26 letters aur end mark.

Maan lo $C_{ab}$ `train` naamon ke un pairs ki ginti hai jinmein $a$ ke theek baad $b$ aata hai, aur $T_a$ saare $b$ par $C_{ab}$ ka sum. Diye gaye $k$ ke liye model kehta hai

$$p(b \mid a) = \frac{C_{ab} + k}{T_a + 27 k}$$

aur neeche ka hissa 0 ho to $p = 0$. $k$ ka score `dev` naamon par uski perplexity hai: saare `dev` naamon ke saare $M$ pairs ki probabilities $p_1, \dots, p_M$ hon to

$$\text{score}(k) = \exp\left(-\frac{1}{M} \sum_{i=1}^{M} \ln p_i\right)$$

Agar inmein se koi $p_i$ 0 hai, to score infinity hai.

**`best_k(train, dev, ks)` likho.** `train` aur `dev` strings ki lists hain, `ks` 1-D float array hai. Sabse achha $k$ aur ek 1-D array return karo jismein har `ks[i]` ka score diye gaye kram mein ho. Sabse achhe $k$ ka score sabse kam hota hai. Jo scores sabse kam score se zyada se zyada uske $10^{-9}$ guna upar hain, wo uske barabar maane jaate hain: unmein se, aur saare scores infinity hon tab bhi, **sabse chhota** $k$ return karo.

`train` khaali ho sakta hai; `dev` mein kam se kam ek naam hai. Function ke aas paas ka program cases padhta hai aur result print karta hai.
