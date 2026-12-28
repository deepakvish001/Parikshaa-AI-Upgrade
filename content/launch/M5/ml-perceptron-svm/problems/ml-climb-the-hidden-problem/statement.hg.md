Ek housing society ke paani ke pipes par sensors lage hain. Ek reading numbers ki row $x$ hai, label $y$ ke saath: leak ke liye `1`, theek pipe ke liye `-1`. Chhoota hua leak jhoothe alarm se mehnga hai, isliye har label ka apna daam hai: leak wali row ke liye $C_i$ `cap_leak` hai aur baaki ke liye `cap_sound`. Rule mein weights $w$ hain aur koi bias nahi. Hume ye **chhota** chahiye

$$P(w) = \frac{1}{2}\,\|w\|^2 + \sum_{i=1}^{n} C_i \max(0,\ 1 - y_i\,(w \cdot x_i))$$

Iske peeche ek doosri problem hai. Usme har row ka ek number $a_i$ hai, jahan $0 \le a_i \le C_i$, aur use ye **bada** chahiye

$$D(a) = \sum_{i=1}^{n} a_i - \frac{1}{2}\,\|w(a)\|^2 \quad \text{jahan} \quad w(a) = \sum_{i=1}^{n} a_i\, y_i\, x_i$$

Har allowed $a$ aur har $w$ ke liye $D(a)$ kabhi $P(w)$ se upar nahi hota. Isliye sabse kam cost in dono ke beech hai, aur inki doori batati hai ki ab aur kitna bach sakta hai.

Program $D$ par chadhta hai. Shuru mein saare $a_i$ 0 hain. Wo `K` **sweeps** karta hai. Ek sweep har row par ek baar jaata hai aur sirf $a_i$ ko 0 se $C_i$ tak ki us value par le jaata hai jo $D$ ko **sabse bada banati hai, jabki baaki saare numbers wahi rehte hain**. Agli row ko ye badlaav dikhta hai. Sweeps 1, 3, 5, … rows par pehli se aakhri tak jaate hain; sweeps 2, 4, 6, … aakhri se pehli tak.

Har sweep ke baad $w = w(a)$ lo aur teen numbers batao: $P(w)$, $D(a)$ aur **gap**, yaani ab tak ka sabse chhota $P$ (is sweep wala bhi) minus is sweep ka $D$.

**`climb(X, y, cap_leak, cap_sound, K)` likho.** `X` ka shape `(n, d)` hai aur `y` ka `(n,)`. Shape `(K, 3)` ki array return karo jisme har sweep ka $P$, $D$ aur gap ho, aur saath mein aakhri $w$. Koi row poori zero ho sakti hai: tab $D$ $a_i = C_i$ par sabse bada hai. Inputs ko mat badalna.
