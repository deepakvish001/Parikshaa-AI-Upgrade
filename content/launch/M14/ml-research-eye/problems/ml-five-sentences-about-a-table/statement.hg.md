Results table mein rounded accuracies chhapi hain. Har claim ke liye tay karo ki wo pakka sahi, pakka galat, ya bataya nahi ja sakta.

**`judge_claims(table, places, kind, j, a, b, x)` likho.** `table` `(r, c)`: rows models, columns test sets, percent mein; column `j` mein `places[j]` decimals (0, 1 ya 2). Chhapi `v` ke peeche koi bhi asli value hai jo aakhri digit ke aadhe unit se zyada door na ho, siron samet, aur 0 se 100 mein; 1 decimal ho to `78.4` 78.35 se 78.45 ho sakta hai. Chhupi values independent.

`table` aur `x` hazaarve (thousandths) mein whole numbers: 78.4 = `78400`, "at least 2 test sets" = `x = 2000`. Aakhri paanch barabar length ke arrays, har claim ka ek; use na hone wali values 0; `j`, `a`, `b` 0 se.

Set `j` par models `a`, `b` ke asli $A$, $B$, aur saare sets par unke average $\bar{A}$, $\bar{B}$:

| kind | claim kehta hai | exactly |
|---|---|---|
| `points` | a, b se kam se kam x percentage points upar | $A - B \ge x$ |
| `better` | a, b se kam se kam x percent behtar | $A - B \ge \frac{x}{100} \cdot B$ |
| `cut` | a, b ki errors kam se kam x percent kaatta hai | $(100 - B) - (100 - A) \ge \frac{x}{100} \cdot (100 - B)$ |
| `fewer` | b, a se kam se kam x guna errors karta hai | $100 - B \ge x \cdot (100 - A)$ |
| `mean` | average mein a, b se kam se kam x points upar | $\bar{A} - \bar{B} \ge x$ |
| `wins` | a, b se kam se kam x test sets par strictly upar | $A > B$ wale sets ki ginti $\ge x$ |
| `best` | set j par a har doosre model se strictly upar | `A >` baaki sab |

**Har claim ka ek integer return karo:** har mumkin chhupi value par sahi to `1`, **kisi** par nahi to `0`, table bata na sake to `-1`. Inputs ko mat badalna.
