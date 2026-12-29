Rozana bijli ke kharch ko dheere badalte level, har `period` din par dohraate rhythm, aur bache hisse mein baanto.

$x_t$ din $t$ (0 se) ka kharch, $p$ `period`, $h = \lfloor p / 2 \rfloor$. Sirf **inner days** $t = h, \ldots, n - 1 - h$ baante jaate hain.

**1. Level.** Odd $p$ ke liye:

$$T_t = \frac{1}{p} \sum_{j=-h}^{h} x_{t+j}$$

Even $p$ ke liye $p + 1$ din, siron wale do aadhe gine:

$$T_t = \frac{1}{p} \left( \frac{x_{t-h}}{2} + \sum_{j=-h+1}^{h-1} x_{t+j} + \frac{x_{t+h}}{2} \right)$$

**2. Rhythm.** Din $t$ ki **place** $t \bmod p$. Har place ke liye uske inner days par $x_t - T_t$ ka mean lo; phir in $p$ numbers ka mean har ek se ghatao, taaki jod 0 ho: $S_0, \ldots, S_{p-1}$.

**3. Leftover.** Har inner day ke liye $R_t = x_t - T_t - S_{t \bmod p}$.

**`split_layers(use, period)` likho.** `use` 1-D float array hai. **Level** (har inner day ka ek, kram mein), **rhythm** (`period` values, place 0 pehle) **aur leftover** (har inner day ka ek) **return karo**. Input mat badalna.
