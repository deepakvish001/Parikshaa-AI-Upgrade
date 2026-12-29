Photos ko `k` numbers mein encode karo, wapas banao, error naapo, aur gino ki storage kitni bachi.

**`squeeze_and_rebuild(X, m, E, D)` likho.** Float arrays: `X` `(n, d)`, har row ek photo; `m` `(d,)`, average photo; `E` `(d, k)`, encoder weights; `D` `(k, d)`, decoder weights. Photo $x$ ke liye:

$$z_j = \sum_{p=1}^{d} (x_p - m_p) \cdot E_{pj}$$

$$\hat{x}_p = m_p + \sum_{j=1}^{k} z_j \cdot D_{jp}$$

$z_j$ photo ke **code** ka `j`-va number hai, aur $\hat{x}_p$ bani hui photo ka pixel `p`.

**Teen cheezein return karo:**

- bani hui photos, `(n, d)`;
- har photo ka error, `(n,)`: uske `d` pixels par naye aur purane pixel ke squared farak ka mean;
- bache hue numbers, ek whole number. Pehle poora `X` store hota tha. Ab `n` codes store hote hain, saath mein `D` aur `m` ek baar. `E` phenk dete hain. Naya tareeka zyada jagah le to jawab negative hai.
