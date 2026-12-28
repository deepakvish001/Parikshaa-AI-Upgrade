Handwriting padhne par ek paper accuracies ki table dikhata hai, percent mein: har row ek model, har column ek test set. Column `j`, `places[j]` decimals (0, 1 ya 2) ke saath chhapa hai. Isliye chhapi value `v` ke peeche ek true value chhupi hai: koi bhi real number jo `v` se aakhri chhape digit ki aadhi unit se zyada door nahi, dono sire shaamil, aur kabhi 0 se neeche ya 100 se upar nahi. 1 decimal ke saath `78.4` ka matlab 78.35 se 78.45 tak kuch bhi ho sakta hai. Chhupi values ek doosre par depend nahi karti.

Table ke neeche claims likhe hain. Maan lo `A` aur `B` test set `j` par models `a` aur `b` ki **true** accuracies hain, aur $\bar{A}$, $\bar{B}$ saare test sets par unke seedhe average:

| kind | claim kya kehta hai | theek matlab |
|---|---|---|
| `points` | a, b se kam se kam x percentage points upar hai | $A - B \ge x$ |
| `better` | a, b se kam se kam x percent behtar hai | $A - B \ge \frac{x}{100} \cdot B$ |
| `cut` | a, b ke errors kam se kam x percent ghatata hai | $(100 - B) - (100 - A) \ge \frac{x}{100} \cdot (100 - B)$ |
| `fewer` | b, a se kam se kam x guna errors karta hai | $100 - B \ge x \cdot (100 - A)$ |
| `mean` | average mein a, b se kam se kam x points upar hai | $\bar{A} - \bar{B} \ge x$ |
| `wins` | a kam se kam x test sets par b se sakht upar hai | $A > B$ wale sets ki ginti $\ge x$ |
| `best` | set j par a har doosre model se sakht upar hai | $A >$ baaki sab |

Jawab `1` do agar claim chhupi values ke **har** possible set par sahi hai, `0` agar **kisi** par bhi sahi nahi, aur `-1` agar chhapi table se pata nahi chal sakta.

**`judge_claims(table, places, kind, j, a, b, x)` likho.** Sab kuch exact rahe, isliye `table` (shape `(r, c)`) aur `x` mein hazaarvein hisse ke poore numbers hain: 78.4 aata hai `78400` ban kar, aur "kam se kam 2 test sets" `x = 2000` ban kar. `places` ki length `c` hai. Aakhri paanch barabar length ke arrays hain, har claim ki ek entry; `kind` mein words hain. `j`, `a`, `b` 0 se ginte hain; jo value claim use nahi karta wo 0 hai. Ek integer array return karo, har claim ka ek jawab. Inputs ko mat badalna.
