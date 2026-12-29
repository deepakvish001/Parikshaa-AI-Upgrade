Raw scores ke do sets se har row ke dono KL divergences bina overflow ke nikaalo.

Scores $a_1, \dots, a_k$ aise shares bante hain:

$$p_i = \frac{\exp(a_i)}{\sum_{j=1}^{k} \exp(a_j)}$$

aur doosre player ke scores se $q$ waise hi. Nikaalo (natural log):

$$\text{first} = \sum_{i=1}^{k} p_i \log \frac{p_i}{q_i} \qquad \text{second} = \sum_{i=1}^{k} q_i \log \frac{q_i}{p_i}$$

Exact numbers me dono **finite** hain. Par scores size me 100000 tak jaate hain, aur share float ke liye bahut chhota ho sakta hai (jaise 0); jawab phir bhi sahi chahiye.

**`two_gaps(A, B)` likho.** `A`, `B` shape `(n, k)` ke float arrays: har position ki row, har move ka column.

**Lambai `n` ke do 1-D arrays return karo:** har row ka `first` aur `second`. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
