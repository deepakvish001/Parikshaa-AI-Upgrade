Ek station master monsoon ke har din ko counts ki ek table mein rakhta hai. Row $i$ baarish ka level hai, column $j$ deri ka level hai, aur $n_{ij}$ un dinon ki ginti hai jinmein dono the. $N$ table ke saare dinon ki ginti hai.

In counts se use chaar cheezein chahiye:

- **joint** table: saare dinon ka kitna hissa har cell mein hai;
- **row shares**: har baarish level ka saare dinon mein hissa;
- **column shares**: har deri level ka saare dinon mein hissa;
- **baarish pata ho to deri** wali table: sirf baarish level $i$ wale dinon mein se kitne hisse mein deri level $j$ tha.

$$P(i, j) = \frac{n_{ij}}{N} \qquad P(j \mid i) = \frac{n_{ij}}{\sum_{k} n_{ik}}$$

Doosre formula ke neeche wala sum row $i$ ke saare columns $k$ par chalta hai.

**`rain_tables(counts)` likho.** `counts` 2-D integer array hai jismein `r` rows aur `c` columns hain. Chaar arrays isi order mein return karo: joint (`r` by `c`), row shares (`r` values), column shares (`c` values), baarish pata ho to deri (`r` by `c`). Agar koi baarish level kabhi dikha hi nahi, to aakhri table mein uski poori row `0` hai. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
