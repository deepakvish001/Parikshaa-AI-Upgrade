Line par ek paani ka nal aisi jagah lagao ki saare gharon ka paani dhone ka kharch plus khudai ka kharch sabse kam ho.

**`tap_spot(b, w, a, c)` likho.** `b` aur `w` length `n` ke 1-D float arrays hain, kisi khaas order mein nahi: ghar $i$ jagah $b_i$ par hai aur $w_i$ baaltiyan dhota hai. Main pipe $a$ par khatam, aur $c$ 0 se upar hai, yaani $c > 0$.

$$\text{cost}(x) = \sum_{i=1}^{n} w_i |x - b_i| + \frac{c}{2} (x - a)^2$$

**Sabse kam cost wali jagah `x` aur wo cost return karo.** Nal **kisi bhi real position** par ho sakta hai, gharon ke beech ya bahar bhi. Do ghar ek jagah ho sakte hain. Best jagah hamesha theek ek hai. Inputs ko mat badalna.
