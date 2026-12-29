Ek policy Gaussian numbers draw karke `tanh` se unhe range mein daba deti hai. Chale gaye action ki log density aur uske gradients nikaalo.

**`shot_odds(raw, mean, rho, half, low, high)` likho.** `raw` ($u_j$ numbers), `mean`, `rho` `(n, d)` hain, har shot ki ek row; `half` mein `d` bounds $h_j$ hain.

Har $u_j$ mean $\mu_j$ aur spread $\sigma_j$ wale normal se, alag-alag, aata hai, aur action hai

$$x_j = h_j \cdot \tanh(u_j)$$

$\rho_j$ pehle `low`..`high` mein clip hota hai, phir

$$\sigma_j = \exp(\text{clip}(\rho_j))$$

Chahiye $\log p(x)$, **chale gaye action** $x = (x_1, \ldots, x_d)$ ki probability **density** ka natural log, raw numbers ka nahi.

**Teen arrays return karo:**

1. har shot ka $\log p(x)$, length `n`;
2. har $\mu_j$ se uska derivative, `(n, d)`;
3. har $\rho_j$ se uska derivative, `(n, d)`.

$\mu$ aur $\rho$ hilne par action $x$ wahi rehta hai. Range ke bilkul bahar wale $\rho_j$ ka derivative 0; theek `low` ya `high` par andar gina jaata hai. $u_j$ sau-do-sau ho tab bhi sab sahi aur finite hona chahiye. Inputs ko mat badalna.
