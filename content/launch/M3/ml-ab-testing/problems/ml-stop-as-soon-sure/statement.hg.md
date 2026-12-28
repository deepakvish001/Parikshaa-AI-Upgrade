Ek food app ek saath bahut saare chhote trials chalati hai. Har trial mein visitors ek ke baad ek aate hain aur har ek order karta hai (1) ya nahi (0). Trial mein do kahaniyan mumkin hain: order rate abhi bhi purana $p$ hai, ya naya $q$ hai. Team har trial ko tabhi rokna chahti hai jab visitors ek kahani saaf kar dein.

Har visitor ke baad **score** ye hai:

$$S = \log \frac{\text{chance of all answers so far, if the rate is } q}{\text{chance of all answers so far, if the rate is } p}$$

natural logarithm ke saath; visitors independent hain. Trial us **pehle** visitor par khatam hota hai jiske baad

- $S \ge \log\frac{1 - \beta}{\alpha}$: verdict `new` hai, ya
- $S \le \log\frac{\beta}{1 - \alpha}$: verdict `old` hai.

Uske baad visitors kya karte hain, usse farq nahi padta. Dono mein se kuch na ho to verdict `open` hai aur trial apne aakhri visitor par khatam hota hai.

**`first_sure(orders, p, q, alpha, beta)` likho.** `orders` integer array hai, shape `(E, T)`, har row ek trial. Trials ki lambai alag alag hai: trial ke aakhri visitor ke baad uski row `-1` se bhari hai. `p` aur `q` float arrays hain, shape `(E,)`; `alpha` aur `beta` numbers hain. `E` lambai ke teen arrays return karo: verdict (`new` ke liye 1, `old` ke liye -1, `open` ke liye 0), kitne visitors lage, aur us waqt ka score.
