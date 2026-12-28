Ek board game ke map par lehar jaisa nadi ka kinara hai. Jagah $x$ par neeche wale edge se uski height $f(x)$ hai. Hume $x = a$ se $x = b$ tak kinare aur neeche wale edge ke beech ka area chahiye, par hum sirf kuch random jagahon par height pooch sakte hain.

Plan ye hai. 0 se 1 ke beech ka har random number $u_i$ map par barabar faili hui ek jagah banta hai, aur wahan hum height padhte hain:

$$x_i = a + (b - a) \cdot u_i, \qquad y_i = f(x_i)$$

Average height ko width se guna karo, yahi area ka andaza hai:

$$\text{area} = (b - a) \cdot \bar{y}, \qquad \bar{y} = \frac{1}{n} \sum_{i=1}^{n} y_i$$

Doosre random numbers se doosra andaza milta. **Standard error** batata hai ki aisa andaza asli area se aam taur par kitna door hota hai:

$$\text{error} = (b - a) \cdot \frac{s}{\sqrt{n}}, \qquad s = \sqrt{\frac{1}{n - 1} \sum_{i=1}^{n} (y_i - \bar{y})^2}$$

Yahan $n$ random numbers ki ginti hai, aur $s$ heights ka failaav hai. Isme $n - 1$ par dhyaan do.

**`guess_area(f, a, b, u)` likho.** `f` ek function hai: use jagahon ka 1-D array do, wo heights ka array deta hai. `u` 1-D float array hai. Area aur uska standard error isi order mein return karo. Jahan kinara neeche wale edge se bhi neeche hai, wahan $f(x)$ negative hai aur wo hissa negative area ginta hai. `u` ko mat badalna.

Function ke aas paas ka program cases padhta hai, `f` banata hai aur result print karta hai.
