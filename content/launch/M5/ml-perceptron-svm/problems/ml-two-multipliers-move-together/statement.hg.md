Ek program classifier ko **ek baar mein do multipliers** badal kar train karta hai. Row $k$ ka label $y_k$ (1 ya -1) hai aur multiplier $\alpha_k$, jahan $0 \le \alpha_k \le C$. Table $K$ batati hai ki do rows kitni milti julti hain; wo symmetric hai, par use kisi insaan ne bhara hai, isliye zaroori nahi ki wo asli dot products se bani ho. Program chahta hai ki ye bada ho:

$$D(\alpha) = \sum_{k} \alpha_k - \frac{1}{2}\sum_{k}\sum_{m} \alpha_k\,\alpha_m\,y_k\,y_m\,K_{km}$$

Training beech mein ruk gayi. Tumhe us waqt ke multipliers, bias $b$ aur pairs ki list milti hai. Har pair $(i, j)$ ke liye, kram se:

1. $k = i$ aur $k = j$ ke liye errors $E_k = \sum_m \alpha_m\,y_m\,K_{mk} + b - y_k$ lo, isi waqt ki values se.
2. $\alpha_j$ ko hilao, aur uske saath $\alpha_i$ ko aise ki $y_i \alpha_i + y_j \alpha_j$ **waisa hi rahe**. Dono 0 aur $C$ ke beech rehne chahiye. Isse $\alpha_j$ ke liye $L$ se $H$ tak ka interval bachta hai.
3. Is interval par $D$, $\alpha_j$ ka ek curve hai jiska bend $\eta = K_{ii} + K_{jj} - 2K_{ij}$ hai. $\alpha_j$ jab $s$ se badalta hai, to $D$ itna badalta hai:

$$G(s) = y_j\,(E_i - E_j)\,s - \frac{\eta}{2}\,s^2$$

- Agar $\eta > 10^{-9}$, to interval ki wo jagah lo jahan $D$ sabse bada hai.
- Warna sabse achhi jagah do siron mein se ek hai. $H$ lo agar uska $G$, $L$ wale se $10^{-9}$ se zyada bada ho, warna $L$ lo. Par agar chune hue sire ka $G$ $10^{-9}$ se upar na ho, to mat hilo.
4. Agar $\alpha_j$ $10^{-9}$ se kam badalne wala ho, to pair **skip** hota hai: kuch nahi badalta, $b$ bhi nahi. Warna pair ek move ginta hai, aur $b$ naya banta hai. Dono multipliers ke badlaav $\Delta_i$ aur $\Delta_j$ ke saath:

$$b_i = b - E_i - y_i \Delta_i K_{ii} - y_j \Delta_j K_{ij}$$

$$b_j = b - E_j - y_i \Delta_i K_{ij} - y_j \Delta_j K_{jj}$$

Naya $b$, $b_i$ hai agar naya $\alpha_i$ **andar** ho (0 aur $C$ dono se $10^{-9}$ se zyada door); warna $b_j$ agar naya $\alpha_j$ andar ho; warna $b_i$ aur $b_j$ ka mean.

**`run_pairs(K, y, C, alpha, b, pairs)` likho.** `K` ka shape `(n, n)` hai, `y` aur `alpha` ka `(n,)`, aur `pairs` integer array hai, shape `(q, 2)`, jiski rows `i, j` hain, 0 se gine hue. Aakhri multipliers, aakhri `b` aur moves ki ginti return karo. Inputs ko mat badalna.
