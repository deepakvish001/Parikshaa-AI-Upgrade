Ek hidden layer wale WGAN critic ki gradient penalty aur weights se uske exact gradients nikaalo.

**`slope_penalty(real, fake, mix, W, b, a, lam, bend)` likho.** `real`, `fake` `(n, d)`, `mix` `(n,)`, `W` `(d, h)`, `b`, `a` `(h,)`; `bend` `"tanh"` ya `"softplus"` hai, jahan softplus $\log(1 + \exp(u))$ hai (natural log).

Critic `d` numbers ki row $x$ ko score deta hai:

$$f(x) = \sum_{j=1}^{h} a_j \, \phi(u_j), \qquad u_j = \sum_{i=1}^{d} x_i W_{ij} + b_j$$

$\phi$ bend hai. Point $k$, real $r_k$ aur fake $q_k$ ko $e_k$ (`mix`, 0 se 1) se milata hai: $p_k = e_k r_k + (1 - e_k) q_k$. Penalty hai

$$P = \frac{\text{lam}}{n} \sum_{k=1}^{n} \left(\|\nabla_x f(p_k)\| - 1\right)^2$$

jahan $\nabla_x f$ input se score ka gradient hai aur $\| \cdot \|$ vector ki aam length.

**Chaar cheezein return karo:** $P$, aur `W`, `b`, `a` se uske exact gradients, har ek apne weight ki shape mein.

Jis point par $\|\nabla_x f\|$ theek 0 ho, wo $P$ mein $\text{lam} / n$ jodta hai par saare gradients mein 0. Points $p_k$ fixed hain: weights par depend nahi karte. Bade $|u_j|$ se `inf` ya `nan` nahi aana chahiye. Inputs ko mat badalna.
