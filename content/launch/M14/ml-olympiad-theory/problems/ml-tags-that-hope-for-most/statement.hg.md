Ek radio station har naye gaane ko tag karta hai. `n` tags ho sakte hain, aur is gaane ke liye tag `i` ke **sahi** hone ka chance `p[i]` hai, baaki tags se independent. Station tags ka ek set $S$ bhejta hai, size 0 se `n` tak kuch bhi. Uske baad hi sunne wale batate hain ki kaunse tags sahi hain.

$T$ bheje gaye tags mein sahi walon ki ginti hai, $Y$ saare sahi tags ki ginti, bheje ho ya nahi, aur $|S|$ bheje gaye tags ki ginti. Score ye hai:

$$F = \frac{(1 + \beta^2) \, T}{\beta^2 \, Y + |S|}$$

aur $F = 1$ jab kuch nahi bheja aur kuch sahi bhi nahi hai. $\beta > 0$ batata hai ki chhoota hua tag galat tag ke mukable kitna dukhta hai; $\beta = 1$ par ye F1 hai.

**`choose_tags(p, beta)` likho.** `p` length `n` ka 1-D float array hai. Do cheezein return karo: station jo bhi sets bhej sakta hai un sab par expected score $\mathbb{E}[F]$ ki sabse badi value, aur length `n` ka int64 array jisme aise ek best set ke har tag ke liye 1 aur baaki ke liye 0 ho. Kai sets best hon to koi bhi ek chalega. `p` ko mat badalna.

Expectation `n` independent tags par hai, aur exact honi chahiye, simulation se nahi.
