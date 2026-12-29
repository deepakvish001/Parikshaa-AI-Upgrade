SMS ko boxes mein daalne wala multinomial Naive Bayes theek karo. `counts[i][j]` batata hai message `i` mein word `j` kitni baar hai, aur `box[i]` uska box hai. Word counts $x_j$ wale naye message ke liye box $k$ ko milta hai

$$\text{score}(k) = \log \frac{n_k}{n} + \sum_{j} x_j \log p_{kj}$$

$n_k$ box $k$ ke seekhe messages ki ginti, $n$ saare seekhe messages, aur $p_{kj}$ ye chance ki box $k$ se nikala word, word `j` ho. `alpha` ek chhoti extra ginti hai jo **list ke har word** ko milti hai, dikha ho ya nahi, taaki koi chance 0 na ho. `log` natural hai.

Program bina error ke chalta hai, par:

- bahut se messages aise box mein jaate hain jisme kam words hain, chahe unke words doosre box mein zyada aam hon;
- ek box ke saare words ke chances $p_{kj}$ ka jod **1 se zyada** aata hai.

**`sort_messages(counts, box, K, alpha, new)` mein galti dhoondho aur theek karo.** `counts` ka shape `(n, V)`, `new` ka `(m, V)`, dono poore numbers. `m` lambai ke **do 1-D arrays return karo**: sabse bade score wala box, aur wo score. Sabse bade se `1e-9` ke andar wale tie hain: **sabse chhota** box number lo.

Word list `V` columns hain, chahe koi word kisi seekhe message mein na ho. Har box mein kam se kam ek seekha message hai.
