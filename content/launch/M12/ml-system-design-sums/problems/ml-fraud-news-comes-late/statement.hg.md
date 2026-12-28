Cab app ko fraud ride ka pata tabhi chalta hai jab bank shikayat karta hai, aksar kai din baad. Isliye aakhri kuch din hamesha saaf dikhte hain. Aaj jo pata hai usse asli rate nikalna hai.

`curve` un purani rides se aata hai jinki kahani poori ho chuki: `curve[d]` un frauds ki ginti hai jo ride ke theek `d` din baad report hue. Har fraud curve ki lambai ke andar report ho jaata hai. Wahi deri ab bhi chalti hai.

Har haal ke din $i$ ke liye tumhe `rides[i]`, dinon mein uski `age[i]` (0 matlab aaj) aur `seen[i]` pata hai, yaani us din ke ab tak report hue fraud. `d` deri wali report tab pata hoti hai jab `d` age se **zyada na ho**.

Maano $p$ har **1000** rides par asli fraud ki ginti hai, sab haal ke dinon ke liye ek hi. $w_i$ us din ke frauds ka wo hissa hai jo ab tak pata hona chahiye. Tab `seen[i]` ek random ginti hai jiska mean hai

$$\mu_i = p \cdot \frac{\text{rides}_i}{1000} \cdot w_i, \qquad P(k) = \frac{\exp(-\mu_i)\, \mu_i^{k}}{k!}$$

aur din ek doosre par nirbhar nahi. $L(p)$ saari gintiyon ke ek saath aane ke chance ka natural log hai.

**Kaagaz par nikalo, phir `true_fraud_rate(curve, rides, age, seen)` likho.** Teen numbers return karo:

- `rate`: wo $p \ge 0$ jo $L(p)$ ko sabse bada kare;
- `spread`: us `rate` par $1 / \sqrt{-L''(p)}$, jahan $L''$ doosra derivative hai; `rate` 0 ho to `0`;
- `waiting`: agar $p$ `rate` hai to in dinon ke kitne fraud average mein abhi report hone baaki hain.

Agar abhi koi report aa hi nahi sakti thi ($p$ kuch bhi ho, har mean 0 hai), to teen zero return karo. Chaaron arguments 1-D integer arrays hain.
