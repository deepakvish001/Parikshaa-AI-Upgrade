Marks table ko ek ek subject karke scale karo, us subject ke mean aur range se. Isse mushkil paper ke 50 aur aasaan paper ke 80 ki tulna ho paati hai.

1. Subject ke average marks ghatao.
2. Subject ki **range** se divide karo: sabse zyada marks minus sabse kam.

$$f_{ij} = \frac{x_{ij} - mean_j}{max_j - min_j}$$

Yahan $x_{ij}$ bachche $i$ ke subject $j$ ke marks hain, aur $mean_j$, $max_j$, $min_j$ subject $j$ ke average, sabse zyada aur sabse kam marks. 0 se upar fair mark matlab "class average se behtar".

Kisi subject me sabke marks same hon to range 0 hai. Tab us subject ka har fair mark `0` hai.

**Naya word: broadcasting.** Table ki shape `(n, d)` hai par averages ki `(d,)`. NumPy shapes ko **daayein se** milata hai: `d` se `d` mil gaya, to `d` numbers ki wahi ek row saari `n` rows ke liye dobara use hoti hai.

**`fair_marks(marks)` likho.** `marks` ki shape `(n, d)` hai: `n` bachche aur `d` subjects.

**Same shape ka fair marks array return karo.** Aas paas ka program cases padhta hai aur results print karta hai.
