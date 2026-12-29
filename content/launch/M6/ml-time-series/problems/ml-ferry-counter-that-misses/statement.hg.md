Kalman filter se shor wale, kabhi gayab counts se **har** din ka chhupa level aur uska variance andaazo.

State $z_t$ mein pehle **level** phir **trend**; $F$ ki rows $(1, 1)$ aur $(0, 1)$:

$$z_t = F z_{t-1} + w_t, \quad y_t = \text{level}_t + e_t$$

$w_t$ ke independent normal shocks ka variance level par `shake` aur trend par `bend`; reading error $e_t$ ka variance `noise`. **Din 0 se pehle** $\mu = (\text{level0}, \text{trend0})$ aur $P$ (2 by 2) ke diagonal par `spread`, baaki 0.

**1. Move**, din 0 chhodkar har din, toote din bhi. $Q$ ke diagonal par `shake`, `bend`:

$$\mu' = F \mu, \quad P' = F P F^\top + Q$$

**2. Correct**, sirf reading ho to. $v = y_t - \mu_0$, $s = P_{00} + \text{noise}$, $k = P_{:,0} / s$:

$$\mu' = \mu + k \cdot v, \quad P' = P - s \cdot k k^\top$$

Log likelihood (natural log; toote din kuch nahi jodte):

$$\log L = -\frac{1}{2} \sum_{\text{readings}} \left( \log(2 \pi s) + \frac{v^2}{s} \right)$$

**`follow_counter(readings, level0, trend0, spread, shake, bend, noise)` likho.** `readings` 1-D float array hai; toota din `np.nan`. **Teen cheezein return karo:** har din ke ant mein levels $\mu_0$, unke variances $P_{00}$, aur $\log L$ (koi reading na ho to 0). Input mat badalna.
