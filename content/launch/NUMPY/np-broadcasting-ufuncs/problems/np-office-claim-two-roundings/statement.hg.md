Office ke `m` workers ke paas `n` bills hain. `paise[i, j]` worker `i` ka bill `j` hai, **paise mein** (100 paise ka 1 rupaya). Negative bill ka matlab refund hai. Do desks har worker ke bills ko poore rupaye mein badalti hain, apne apne tareeke se.

- **HR** **har bill** ko nazdeeki rupaye tak round karta hai aur phir jodta hai. Theek aadha rupaya **bade** number par jaata hai: `2.5` ban jaata hai `3`, aur `-2.5` ban jaata hai `-2`.
- **Bank** pehle bills jodta hai aur **sirf total** ko round karta hai. Theek aadha rupaya **even** number par jaata hai: `2.5` banta hai `2`, `3.5` banta hai `4`.

**Function `claim_totals(paise)` likho jo do arrays `(hr, bank)` lautaye**, dono ki shape `(m,)` aur dtype integer. `paise` ki shape `(m, n)` aur dtype `int64` hai. Use mat badlo.
