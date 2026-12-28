Ek carrom arm har shot ke liye `d` numbers chunta hai, jaise angle aur power. Number $j$ ko $-h_j$ aur $h_j$ ke beech rehna hai. Isliye arm pehle ek raw number $u_j$ normal distribution se nikalta hai, jiska mean $\mu_j$ aur spread $\sigma_j$ hai, har number alag se, aur phir ye khelta hai:

$$x_j = h_j \cdot \tanh(u_j)$$

Network seedha $\sigma_j$ nahi deta, balki ek number $\rho_j$ deta hai. Use pehle `low` se `high` ke range mein clip kiya jaata hai, aur phir

$$\sigma_j = \exp(\text{clip}(\rho_j))$$

Shot se seekhne ke liye $\log p(x)$ chahiye, yaani **khele gaye shot ki** probability **density** ka natural log, $x = (x_1, \ldots, x_d)$, raw numbers ki density ka nahi. Arm apne log mein $u$ rakhta hai, kyunki $x$ jaldi hi bilkul kinare par round ho jaata hai.

**`shot_odds(raw, mean, rho, half, low, high)` likho.** `raw`, `mean` aur `rho` ka shape `(n, d)` hai, har shot ki ek row, aur `half` mein `d` numbers $h_j$ hain. Teen arrays return karo:

1. har shot ka $\log p(x)$, lambai `n`;
2. har $\mu_j$ ke hisaab se uska derivative, shape `(n, d)`;
3. har $\rho_j$ ke hisaab se uska derivative, shape `(n, d)`.

$\mu$ aur $\rho$ hilte waqt khela gaya shot $x$ waisa hi rehta hai. Jo $\rho_j$ range se strictly bahar ho, uska derivative 0 hai; theek `low` ya `high` par wo andar gina jaata hai. $u_j$ saikdon mein ho tab bhi saare numbers sahi aur finite hone chahiye. Inputs ko mat badalna.
