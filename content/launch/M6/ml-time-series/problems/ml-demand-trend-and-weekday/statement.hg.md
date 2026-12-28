Ek housing society har din apna bijli ka kharch likhti hai. Har number mein teen cheezein mili hain: ek dheema level, ek lay jo har `period` din mein dohrati hai, aur jo bacha. Society inhe alag alag dekhna chahti hai.

$x_t$ din $t$ ka kharch hai, din 0 se shuru, $p$ matlab `period`, aur $h = \lfloor p / 2 \rfloor$. Sirf **andar ke din** $t = h, \ldots, n - 1 - h$ baante jaate hain, kyunki level ko dono taraf $h$ din chahiye.

**1. Level.** Agar $p$ odd hai, to ye din $t$ ke aas paas ke $p$ dinon ka mean hai:

$$T_t = \frac{1}{p} \sum_{j=-h}^{h} x_{t+j}$$

Agar $p$ even hai, to $p + 1$ din lete hain aur dono kinaare ke din sirf aadhe gine jaate hain:

$$T_t = \frac{1}{p} \left( \frac{x_{t-h}}{2} + \sum_{j=-h+1}^{h-1} x_{t+j} + \frac{x_{t+h}}{2} \right)$$

**2. Lay.** Din $t$ ki **jagah** $t \bmod p$ hai. Har jagah ke liye, us jagah wale saare andar ke dinon par $x_t - T_t$ ka mean lo. Phir in $p$ numbers ka mean har ek se ghatao, taaki inka sum 0 ho. Nateeje $S_0, \ldots, S_{p-1}$ hain.

**3. Bacha hua.** Har andar ke din ke liye $R_t = x_t - T_t - S_{t \bmod p}$.

**`split_layers(use, period)` likho.** `use` 1-D float array hai. Level (har andar ke din ki ek value, kram mein), lay (`period` values, jagah 0 pehle) aur bacha hua (har andar ke din ki ek value) return karo. Input ko mat badalna.
