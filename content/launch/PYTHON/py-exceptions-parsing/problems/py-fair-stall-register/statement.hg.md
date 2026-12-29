Stall register ki rows check karo, sahi rows ka total nikaalo aur baaki ke refuse hone ka reason batao. Har row `stall,owner,items,price` honi chahiye, jaise `A1,Meena,20,15`.

**Function `load_register(rows)` likho.** **Ye pair return karta hai** `(total, problems)`. `total` saari **accepted** rows ke `items * price` ka sum hai. `problems` refuse hui rows ke pairs `(row_number, reason)` ki list hai, order me; rows 1 se numbered hain.

Khaali ya sirf spaces wali row skip hoti hai: na accept, na refuse, par uska number phir bhi hai. Baaki rows ko har comma par todo aur har field ke aas paas ke spaces hatao. Row ko **pehle** lagne wale reason se refuse karo:

1. `wrong field count`: bilkul 4 fields nahi;
2. `empty NAME`: pehli khaali field, jahan NAME `stall`, `owner`, `items` ya `price` hai;
3. `bad items`: `int()` nahi leta, ya 0 se kam hai;
4. `bad price`: `int()` nahi leta, ya 1 se kam hai;
5. `repeated stall`: pehle ki kisi **accepted** row me wahi stall hai.
