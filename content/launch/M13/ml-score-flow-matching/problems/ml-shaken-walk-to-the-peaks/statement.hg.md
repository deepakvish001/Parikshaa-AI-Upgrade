Ek tray mein syaahi ke kan tairte hain aur $K$ jagah aisi hain jahan syaahi jama hoti hai. Syaahi ki density gol Gaussians ka mixture hai: jagah $k$ ka weight $w_k > 0$, centre $m_k$ ($d$ dimensions ka point) aur variance $v_k$ hai, jo har disha mein same hai. Weights ka sirf ratio maayne rakhta hai; unka jod 1 hona zaroori nahi.

Is density ko hum $\sigma$ size ke noise se dhundhla karte hain. Tab jagah $k$ ka weight aur centre wahi rehta hai aur variance $v_k + \sigma^2$ ho jaata hai. Dhundhli density ka teer uske log ka point ke hisaab se gradient hai:

$$s(x, \sigma) = \nabla_x \log \sum_k w_k \, N(x;\ m_k,\ v_k + \sigma^2)$$

Yahan $N(x; m, c)$ poori $d$-dimensional Gaussian density hai, centre $m$ aur har disha mein variance $c$, apne normalising constant ke saath.

Kan noise levels $\sigma_1, \ldots, \sigma_L$ se diye gaye kram mein guzarte hain. Level $l$ par step size $a_l = \epsilon \, \sigma_l^2 / \sigma_L^2$ hai, aur har kan `T` steps leta hai

$$x \leftarrow x + \frac{a_l}{2} \, s(x, \sigma_l) + \sqrt{a_l} \, z$$

jahan $z$ diya hua noise hai, har step ka naya.

**`shaken_walk(X, w, M, var, sigmas, eps, Z)` likho.** `X` ka shape `(n, d)`, `w` aur `var` ka shape `(K,)`, `M` ka shape `(K, d)`, `sigmas` ka shape `(L,)` hai, `eps` hi $\epsilon$ hai, aur `Z` ka shape `(L, T, n, d)` hai: `Z[l, j]` level `l` ke step `j` ka noise hai. Do arrays return karo:

- aakhri positions, shape `(n, d)`;
- har jagah ka **share**, shape `(K,)`: har kan ke liye uski aakhri position dekh kar wo chance lo ki wo **bina blur** wali density mein jagah `k` se aaya, phir saare kan par average lo.

Koi kan itna door ho sakta hai ki wahan har density float mein 0 ho; jawab tab bhi sahi hona chahiye. Inputs ko mat badalna.
