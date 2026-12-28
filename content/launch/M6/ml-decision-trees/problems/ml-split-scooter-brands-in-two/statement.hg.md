Ek scooter repair shop ke paas purane repairs ki list hai: **brand** (`0` se `k-1` tak ka number) aur **cost** rupaye mein. Maalik do counter banana chahta hai. Har brand poora ka poora ek hi counter par jaata hai, aur har counter ko kam se kam ek brand milta hai. Ek counter ke andar ki costs jitni ho sake ek jaisi honi chahiye.

Maan lo $V$ saari $n$ costs ka variance hai ($n$ se bhaag do, $n-1$ se nahi). Counters mein $n_A$ aur $n_B$ repairs hain, aur unke variance $V_{A}$ aur $V_{B}$ hain. **Fall** ye hai:

$$\text{fall} = V - \frac{n_A}{n} V_A - \frac{n_B}{n} V_B$$

**`split_brands(brand, cost, k)` likho.** `brand` aur `cost` length $n$ ke 1-D integer arrays hain. Sabse bade fall wala bantwara dhoondho. Do cheezein return karo: **saste counter** (jiski mean cost chhoti hai) ke brands badhte kram mein, aur fall.

- Jis brand ka list mein koi repair nahi, wo kisi counter mein nahi hai aur kabhi return nahi hota.
- `1e-9` se kam farq wale falls barabar maane jaate hain. Sabse achhe ke barabar wale bantwaron mein wo lo jisme saste counter mein **sabse kam brands** hon.
- Agar list mein ek hi brand hai, ya sabse achha fall `1e-9` se kam hai, to khaali list aur `0.0` return karo.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
