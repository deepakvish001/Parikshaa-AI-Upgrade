Har attention head ko uske attention map se uski aadat ke hisaab se naam do: pichhla word sunna, khud ko, pehla word, ya faila hua.

`maps` `(h, n, n)` shape ka float array hai: `maps[a, i, j]` batata hai ki head `a` me listener `i` word `j` ko kitna sunta hai. Har row ka jod 1 hai. Koi mask nahi, to listener baad wale words bhi sun sakta hai.

Listeners 0 aur 1 se aadatein alag pehchani nahi jaati (listener 1 ke liye pichhla word **hi** pehla word hai), isliye neeche ke saare numbers sirf listeners $i = 2, \dots, n-1$ use karte hain. Ek head $A$ aur aise $c = n - 2$ listeners ke liye:

$$P = \frac{1}{c}\sum_{i=2}^{n-1} A_{i,i-1} \qquad S = \frac{1}{c}\sum_{i=2}^{n-1} A_{i,i} \qquad F = \frac{1}{c}\sum_{i=2}^{n-1} A_{i,0}$$

$$E = \frac{1}{c}\sum_{i=2}^{n-1} \left(-\sum_{j=0}^{n-1} A_{ij} \log_2 A_{ij}\right)$$

$E$ bits me mean **entropy** hai: listener sirf ek word sune to 0, saare words barabar sune to $\log_2 n$. Weight 0 isme 0 jodta hai.

Naam is list ki pehli sach line hai:

1. `previous` agar $P \ge 0.5$
2. `itself` agar $S \ge 0.5$
3. `first` agar $F \ge 0.5$
4. `spread` agar $E \ge \log_2(n) - 1$
5. warna `mixed`

Limit se `1e-9` se kam chhoti value ko limit tak pahunchi maana jaata hai, taaki rounding faisla na kare.

**`name_heads(maps)` likho.** `h` pairs `(name, E)` ki list return karo, har head ka ek, order me. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
