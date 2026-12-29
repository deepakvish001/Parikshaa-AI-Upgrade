Har message ke jode ki likeness unke saanjhe tukdon se naapo. Log `ok`, `okk` aur `okay` likhte hain, isliye poore words compare nahi karte. **Tukda** `k` padosi characters hain, spaces bhi. `ok ok` mein length 2 ke chaar tukde hain: `ok`, `k␣`, `␣o`, `ok` (`␣` space hai).

$N_s(u)$ message $s$ mein tukda $u$ kitni baar hai, overlap samet. Raw likeness hai

$$r(s, v) = \sum_{u} N_s(u) \cdot N_v(u)$$

aur likeness hai

$$k(s, v) = \frac{r(s, v)}{\sqrt{r(s, s) \cdot r(v, v)}}$$

`k` se kam characters wale message mein koi tukda nahi. Uski likeness har message se, **khud se bhi**, 0 hai.

**`message_likeness(texts, k)` likho.** `texts` `n` strings ki list hai. Har jode ke $k(s, v)$ wala **`(n, n)` float array return karo**. Har character jaisa hai waisa gina jaata hai.
