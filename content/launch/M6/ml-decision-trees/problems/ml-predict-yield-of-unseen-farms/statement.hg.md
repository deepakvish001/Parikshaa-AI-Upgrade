Readings aur training kheton ki is season ki yield se naye kheton ki yield predict karo. Har reading 0 se 100 tak hai; kuch missing (`nan`) hain.

**`predict_yield(X, y, X_new)` likho.** `X` ka shape `(n, p)`, `y` ki lambai `n`, `X_new` ka `(m, p)`; dono tables mein `nan` ho sakta hai. **`m` predicted yields return karo.** Kaise karo ye tum par hai.

- Har district mein asli yield "kya ye reading us line se upar hai?" jaise yes/no sawaalon ke ek fixed set par chalti hai. Wo **milkar** kaam karte hain: agla sawaal pichhle jawab par nirbhar hai. Har reading maayne nahi rakhti.
- Missing reading ittefaq nahi: chhupe rule mein uske bina wale saare khet do mein se ek side jaisa behave karte hain.
- Ek season ka `y` asli yield plus kismat hai, lagbhag 6 upar-neeche (normal, standard deviation 6). Jo prediction ek-ek khet copy kare wo unki kismat bhi copy karta hai.
- District `0` practice ke liye: 8 se 40 training khet, koi kismat nahi. Baaki sab mein 600 ya zyada.

**Kab manzoor:** naye kheton ki asli yield $r_i$ (bina kismat) ke saath har case mein

$$\frac{1}{m} \sum_{i=1}^{m} |\hat{y}_i - r_i| \le 2.8$$

Sab kheton ke liye ek value lagbhag 12 deti hai, ek sawaal lagbhag 7, aur har training khet ke akele hone tak uga tree lagbhag 5. Dhyaan se bana solution 1 ke paas rehta hai. Bina fixed seed ke random numbers mat use karo.
