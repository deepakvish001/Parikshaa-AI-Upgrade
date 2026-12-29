Delays ke median ko bootstrap karo aur uska standard deviation aur percentile interval lautao.

`n` delays; har redraw `n` jagahein repeats ke saath chunta hai, `b` baar. Jagahon ke liye **theek** ye call use karo:

`np.random.default_rng(seed).integers(0, n, size=(b, n))`

Row `r` me redraw `r` ki `n` jagahein (0 se) hain.

**`redraw_median(late, b, seed, level)` likho.** `late` lambai `n` ka 1-D float array hai.

**Chaar numbers return karo:**

1. `late` ka median;
2. `b` redrawn medians ka standard deviation, divisor `b - 1`;
3. aur 4. medians ke beech ke `level` percent ke low aur high ends.

Even count me median beech ki do values ka mean. Medians ko sort karo $m_0 \le \dots \le m_{b-1}$; ends shares $q = \frac{100 - \text{level}}{200}$ aur $1 - q$ par. Share $q$ jagah $h = q \cdot (b - 1)$ par; $h$ poora na ho to do padosiyon ke beech linear. Inputs ko mat badalna.
