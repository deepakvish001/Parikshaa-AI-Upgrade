- **Floor** matlab "neeche round": sirf poore group. Positive poore numbers ke liye `a / b` **hi** floor hai. 130 / 40 = 3.
- **Ceil** matlab "upar round": sabke liye kaafi group. 40 seats par 130 bachchon ko 4 bus chahiye, 3 nahi.

Positive `a` aur `b` ke liye ceil ka integer formula:

**ceil(a / b) = (a + b − 1) / b**

Ye kyun chalta hai: `b − 1` jodne se koi bhi bacha hua agle `b` ke multiple ke paar chala jaata hai, par poora multiple kabhi paar nahi jaata. 120 aur 40 ke liye: (120 + 39) / 40 = 159 / 40 = 3, jo sahi hai, kyunki 120 bachche bilkul 3 bus bharte hain. 130 ke liye: 169 / 40 = 4.

**Sabse paas ke** poore number tak rounding, positive values ke liye: `(a + b / 2) / b`. 7 / 2 = 3.5 ke liye ye (7 + 1) / 2 = 4 deta hai.

`ceil((double) a / b)` kyun nahi? Aksar chal jaata hai, par jahan zaroorat nahi wahan doubles laata hai, aur bahut badi values par double bilkul sahi nahi rehta. **Integer formula har baar bilkul sahi hai.**
