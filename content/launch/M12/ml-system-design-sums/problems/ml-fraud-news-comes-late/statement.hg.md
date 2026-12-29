Frauds ride ke kuch din baad report hote hain, isliye haal ke din saaf dikhte hain. Ab tak ke reports se sabse mumkin asli fraud rate nikaalo.

**`true_fraud_rate(curve, rides, age, seen)` likho.** Chaaron 1-D integer arrays hain.

- `curve[d]`: purane, poore ho chuke data mein, ride ke theek `d` din baad report hue frauds. Har fraud curve ki length ke andar report ho jaata hai. Ab bhi wahi delays hain.
- Har haal ke din $i$ ke liye: `rides[i]`, din mein uski age `age[i]` (0 aaj hai) aur `seen[i]`, uske ab tak report hue frauds. Delay `d` wala report tab pata hai jab `d` age se **zyada na ho**.

Maano $p$ har **1000** rides par asli frauds hain, saare haal ke dinon ke liye same, aur $w_i$ din ke frauds ka wo hissa jo ab tak pata hona chahiye. `seen[i]` Poisson hai, mean

$$\mu_i = p \cdot \frac{\text{rides}_i}{1000} \cdot w_i, \qquad P(k) = \frac{\exp(-\mu_i)\, \mu_i^{k}}{k!}$$

Din ek doosre se independent hain. $L(p)$ saare counts ke ek saath hone ke chance ka natural log hai.

**Teen numbers return karo:**

- `rate`: wo $p \ge 0$ jo $L(p)$ ko sabse bada kare;
- `spread`: us `rate` par $1 / \sqrt{-L''(p)}$ ($L''$ doosra derivative hai); `rate` 0 ho to `0`;
- `waiting`: agar $p$, `rate` hai to in dinon ke kitne frauds average mein abhi report hone baaki hain.

Agar abhi tak koi report aa hi nahi sakta tha (kisi bhi $p$ par har mean 0), to teen zeros return karo.
