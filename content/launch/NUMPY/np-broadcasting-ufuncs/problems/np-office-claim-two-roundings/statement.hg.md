**Function `claim_totals(paise)` likho jo do arrays `(hr, bank)` lautaye**, dono ki shape `(m,)`, dtype integer, rupaye me. `paise[i, j]` worker `i` ka bill `j` hai, **paise me** (100 paise ka 1 rupaya); negative bill refund hai.

- **HR** **har bill** ko nazdeeki rupaye tak round karke jodta hai. Theek aadha rupaya **bade** number par jaata hai: `2.5` banta hai `3`, aur `-2.5` banta hai `-2`.
- **Bank** pehle bills jodta hai aur **sirf total** ko round karta hai. Theek aadha rupaya **even** number par jaata hai: `2.5` banta hai `2`, `3.5` banta hai `4`.

`paise` ki shape `(m, n)` aur dtype `int64` hai. Use mat badlo.
