Ek app SMS ko Home, Offers aur Bank jaise boxes mein baantta hai. Wo pehle se bante hue messages se seekhta hai: `counts[i][j]` batata hai ki message `i` mein word `j` kitni baar hai, aur `box[i]` uska box hai.

Naye message mein word counts $x_j$ hon, to har box $k$ ko ye score milta hai

$$\text{score}(k) = \log \frac{n_k}{n} + \sum_{j} x_j \log p_{kj}$$

Yahan $n_k$ box $k$ ke seekhe hue messages ki ginti hai, $n$ saare seekhe hue messages ki ginti, aur $p_{kj}$ ye chance ki box $k$ se uthaya gaya ek word, word `j` ho. `alpha` ek chhoti extra ginti hai jo **list ke har word** ko milti hai, dikha ho ya nahi, taaki koi chance 0 na ho. `log` natural logarithm hai.

Editor ka program bina error ke chalta hai, par team do baatein batati hai:

- lambe messages zyada tar sahi box mein jaate hain, par bahut chhote messages aksar aise box mein chale jaate hain jisme thode hi words hain;
- ek box ke saare words ke chances $p_{kj}$ jodne par **1 se zyada** aata hai.

**`sort_messages(counts, box, K, alpha, new)` ki galti dhoondho aur theek karo.** `counts` ka shape `(n, V)` hai, `new` ka shape `(m, V)`; dono mein whole numbers hain. Length `m` ke do 1-D arrays return karo: sabse bade score wala box, aur wo score. Jin boxes ka score sabse bade score se `1e-9` ke andar hai, wo barabar maane jaate hain: **sabse chhota** box number lo.

Word list yahi `V` columns hain, chahe koi word kisi bhi seekhe hue message mein na ho. Har box mein kam se kam ek seekha hua message hai.
