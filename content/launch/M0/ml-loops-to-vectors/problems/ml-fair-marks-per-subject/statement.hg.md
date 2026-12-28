Maths ka paper mushkil tha aur Drawing ka aasaan, isliye Maths ke 50 shayad Drawing ke 80 se behtar kaam hai. Sahi tulna ke liye teacher har mark ko do steps mein badalti hai, **ek baar mein ek subject**:

1. Subject ka average mark ghatao.
2. Subject ki **range** se divide karo: uska sabse bada mark minus sabse chhota mark.

$$f_{ij} = \frac{x_{ij} - mean_j}{max_j - min_j}$$

Yahan $x_{ij}$ subject $j$ mein bachche $i$ ke marks hain, aur $mean_j$, $max_j$ aur $min_j$ subject $j$ ke average, sabse bade aur sabse chhote marks hain. Fair mark 0 se upar ho to matlab "class ke average se behtar".

Agar kisi subject mein sab bachchon ke marks same hain, to uski range 0 hai. Tab us subject ka har fair mark `0` hai.

**Naya shabd: broadcasting.** Table ka shape `(n, d)` hai, par averages ka shape `(d,)` hai: har subject ka ek number. NumPy phir bhi dono ke saath kaam kar leta hai. Wo dono shapes ko **daayein se** milata hai: `d` ke saamne `d` hai, isliye dono fit hain, aur `d` numbers ki wahi ek row `n` rows mein se har ek ke liye dobara use hoti hai. Isi dobara use ko broadcasting kehte hain.

**`fair_marks(marks)` likho.** `marks` ek array hai jiska shape `(n, d)` hai: `n` bachche aur `d` subjects. Fair marks ka array return karo, usi shape mein.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
