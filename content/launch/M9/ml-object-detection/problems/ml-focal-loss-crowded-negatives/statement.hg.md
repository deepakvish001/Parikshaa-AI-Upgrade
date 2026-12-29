Detector ka focal loss nikaalo, aur ye ki aasaan negatives usme plain cross-entropy ke muqable kitna jodte hain.

`logits` aur `targets` `(A, C)` hain. Target `1` (haan), `0` (na) ya `-1` (**ignore**, kahin nahi gina jaata).

Logit $z$ ke liye $p = \frac{1}{1 + \exp(-z)}$. $p_t$ sahi jawab ko di probability hai, $\alpha_t$ uska weight:

- target 1: $p_t = p$, $\alpha_t = \text{alpha}$
- target 0: $p_t = 1 - p$, $\alpha_t = 1 - \text{alpha}$

$$\text{focal} = -\alpha_t \cdot (1 - p_t)^{\text{gamma}} \cdot \log(p_t) \qquad \text{plain} = -\log(p_t)$$

Natural log; logit 0 matlab theek $p = 0.5$; har $x$ ke liye $x^0 = 1$.

**`focal_report(logits, targets, alpha, gamma, easy)` likho** jo return kare:

1. `loss`: non-ignored entries par `focal` ka sum, target-1 entries ki ginti se divide (koi na ho to 1 se).
2. `focal_share`: focal sum ka wo hissa jo **aasaan negatives** (target 0 aur $p < \text{easy}$) se aata hai.
3. `plain_share`: `plain` ke sum ke liye wahi hissa.

Share 0 se 1 hai; uska total `1e-12` se chhota ho to share 0.

Logits -1000 se 1000 tak jaate hain aur loss sahi rehna chahiye: car par logit -1000 ka plain loss 1000 hai. Inputs ko mat badalna.
