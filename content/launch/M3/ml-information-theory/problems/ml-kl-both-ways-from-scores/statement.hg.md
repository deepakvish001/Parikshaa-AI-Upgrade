Do computer players ek board game ki wahi positions dekhte hain. Har position mein $k$ moves hain, aur har player har move ko ek kachcha **score** deta hai, koi bhi real number. Scores $a_1, \dots, a_k$ se **shares** (player har move ko kitni baar chunega) aise bante hain

$$p_i = \frac{\exp(a_i)}{\sum_{j=1}^{k} \exp(a_j)}$$

Pehle player ke scores se $p$ milta hai, doosre ke scores se isi tarah $q$. Dono players ek doosre se kitne door hain? Ye is par tika hai ki sach mein khel kaun raha hai:

$$\text{first} = \sum_{i=1}^{k} p_i \log \frac{p_i}{q_i} \qquad \text{second} = \sum_{i=1}^{k} q_i \log \frac{q_i}{p_i}$$

Logarithm natural hai. Exact numbers mein har share 0 se upar hai, isliye dono faasle hamesha **finite** hain. Par yahan scores ka size 100000 tak jaata hai, aur koi share itna chhota ho sakta hai ki float use rakh hi na paaye. Tumhare jawab phir bhi sahi hone chahiye.

**`two_gaps(A, B)` likho.** `A` aur `B` shape `(n, k)` ke float arrays hain: har position ki ek row, har move ka ek column, `A` pehle player ka aur `B` doosre ka. Lambai `n` ke do 1-D arrays return karo: har row ke liye `first` aur `second`. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
