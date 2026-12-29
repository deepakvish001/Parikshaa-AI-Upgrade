Forward aur central difference ke liye `lo` aur `hi` ke beech wo step `h` dhundo jo error bound sabse kam kare.

$x$ par curve ki slope do readings se nikaalte hain, har ek $\varepsilon$ (`eps`) tak galat:

- **forward:** $x$ aur $x + h$ par padho, $h$ se divide;
- **central:** $x - h$ aur $x + h$ par padho, $2h$ se divide.

$A$ (`m2`) aur $B$ (`m3`) doosre aur teesre derivative ke sabse bade size hon to error zyada se zyada

$$E_1(h) = \frac{A h}{2} + \frac{2 \varepsilon}{h}$$

forward ke liye, aur

$$E_2(h) = \frac{B h^2}{6} + \frac{\varepsilon}{h}$$

central ke liye. Sirf $lo \le h \le hi$ possible hai.

**`best_gaps(eps, m2, m3, lo, hi)` likho.** Paanchon shape `(n,)` ke `float64` arrays hain, har curve ki ek entry.

**Shape `(n, 4)` ka array return karo** jiske columns hain: sabse chhote $E_1$ wala allowed `h`, wo $E_1$, sabse chhote $E_2$ wala allowed `h`, wo $E_2$. Har `h` par error 0 ho to `h = lo` chuno. Inputs ko mat badalna.

Best `h` pencil se nikaalo; bahut saari values try karna kaafi exact nahi.
