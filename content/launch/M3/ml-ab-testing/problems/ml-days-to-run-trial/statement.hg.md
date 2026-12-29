Chahi gayi power ke liye sabse kam visitors aur usme lagne wale din nikaalo.

Aaj $p$ share order karta hai. Ummeed wala relative badlav `lift` hai, to nayi rate $q = p \cdot (1 + \text{lift})$ (negative `lift` darr wali girawat). $N$ visitors me se $w$ share naya page dekhta hai, $(1-w)$ purana. **Gap** (nayi rate minus purani) normal hai:

- kuch na badle to: centre 0, sd $s_0 = \sqrt{m(1-m)\left(\frac{1}{(1-w)N} + \frac{1}{wN}\right)}$, $m = (1-w)p + wq$;
- badlav asli ho to: centre $q - p$, sd $s_1 = \sqrt{\frac{p(1-p)}{(1-w)N} + \frac{q(1-q)}{wN}}$.

Badlav tab announce hota hai jab gap 0 se ek **limit** se zyada door ho; limit aisi ki bina badlav wala page `alpha` chance se announce ho, dono sides milakar. Badlav asli ho to gap ko kam se kam `power` chance se **asli wali side par** limit paar karni hai.

**Sabse chhota aisa $N$ (real) nikaalo aur `trial_days(p, lift, w, alpha, power, visitors)` likho.** $(1-w)N$ aur $wN$ ko alag alag poore visitors tak upar round karo.

**Purane page ke visitors, naye ke, aur poore din return karo**, `visitors` log roz aate hain.

`statistics.NormalDist().inv_cdf(c)` wo standard normal point deta hai jiske neeche chance `c` hai.
