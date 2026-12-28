Ek trained model mein kai attention heads hain, aur charcha mein har ek ki apni aadat hai: ek hamesha theek pehle wala word sunta hai, ek khud ko sunta hai, ek pehle word par laut jaata hai. Team ko aisa program chahiye jo maps padhe aur har head ko naam de.

`maps` shape `(h, n, n)` ka float array hai: `maps[a, i, j]` batata hai ki head `a` mein listener `i` word `j` ko kitna sunta hai. Har row ka jod 1 hai. Koi mask nahi hai, isliye listener baad ke words bhi sun sakta hai.

Listener 0 aur 1 se aadat ka farq pata nahi chalta (listener 1 ke liye pichhla word **hi** pehla word hai), isliye neeche ke saare numbers sirf listeners $i = 2, \dots, n-1$ se bante hain. Ek head $A$ ke liye, aise $c = n - 2$ listeners ke saath:

$$P = \frac{1}{c}\sum_{i=2}^{n-1} A_{i,i-1} \qquad S = \frac{1}{c}\sum_{i=2}^{n-1} A_{i,i} \qquad F = \frac{1}{c}\sum_{i=2}^{n-1} A_{i,0}$$

$$E = \frac{1}{c}\sum_{i=2}^{n-1} \left(-\sum_{j=0}^{n-1} A_{ij} \log_2 A_{ij}\right)$$

$E$ bits mein ausat **entropy** hai: 0 jab listener sirf ek word sunta hai, $\log_2 n$ jab saare words barabar sune jaate hain. 0 weight isme 0 jodta hai.

Naam is list ki pehli sahi line hai:

1. `previous` agar $P \ge 0.5$
2. `itself` agar $S \ge 0.5$
3. `first` agar $F \ge 0.5$
4. `spread` agar $E \ge \log_2(n) - 1$
5. `mixed` warna

Jo value apni seema se `1e-9` se bhi kam chhoti ho, use seema tak pahunchi hui maano, taaki rounding faisla na kare.

**`name_heads(maps)` likho.** `h` pairs `(name, E)` ki list return karo, har head ke liye ek, usi kram mein. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
