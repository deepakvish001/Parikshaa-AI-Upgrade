Gaddha (pothole) detector ko average precision se score karo, jahan kuch asli gaddhe **hard** mark hain aur unka na inaam na saza.

**`finder_score(real, guess, line)` likho.** `real` `(m, 6)`: photo, `x1`, `y1`, `x2`, `y2`, hard (0 ya 1). `guess` `(g, 6)`: photo, score, `x1`, `y1`, `x2`, `y2`. Kisi mein bhi 0 rows ho sakti hain. Box `x1, y1, x2, y2` hai, `x1 < x2`, `y1 < y2`. **Overlap** = common area / milkar ghera area.

**Judging.** Saari photos ke guesses ek saath lo, bada score pehle (barabar: input order). Har ek ke liye usi photo ke **saare** asli gaddhe dekho, mile hue bhi; sabse bada overlap wala chuno (tie: input mein pehle wala).

1. Photo mein asli gaddha nahi, ya sabse bada overlap `line` se kam: **wrong**.
2. Warna, chuna hua hard hai: **skipped**, chahe kitni baar ho.
3. Warna, pehle wale guess ne mil liya hai: **wrong**.
4. Warna **right**, aur gaddha mil gaya.

**Number.** Skipped guesses hata do. Bache mein guess $r$ ke baad:

$$p_r = \frac{\text{right guesses among the first } r}{r}$$

$R$ asli gaddhe jo hard nahi, ho to:

$$\text{score} = \frac{1}{R} \sum_{r \text{ is right}} \max_{q \ge r} p_q$$

$R = 0$ ho to score `-1`.

**Score aur right, wrong, skipped guesses ki ginti return karo.** Inputs ko mat badalna.
