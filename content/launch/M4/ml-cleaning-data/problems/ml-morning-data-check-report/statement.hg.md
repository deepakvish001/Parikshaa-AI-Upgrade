Meter table ke har column ki chhoti quality report banao, aur repeated rows gino.

`table` 2-D float array hai jisme $N$ rows aur $c$ columns hain, aur `nan` missing value hai. Har column ke liye nikaalo:

- `missing`: kitni values missing hain;
- `distinct`: kitni **alag** values maujood hain; missing nahi gini jaati;
- `outside`: kitni maujood values column ke `low` se chhoti ya `high` se badi hain; limit ke barabar value theek hai;
- `verdict`: is list ki upar se neeche pehli sach line:

| code | true when |
|---|---|
| 4 | every value is missing |
| 3 | exactly one different value is present |
| 2 | more than `most` percent of the $N$ values are missing |
| 1 | `outside` is more than 0 |
| 0 | nothing above is true |

Poori table ke liye `repeated` nikaalo: kitni rows har column mein kisi **pehle wali** row ke barabar hain. Yahan ek hi column ki do missing values barabar maani jaati hain.

**`check_report(table, low, high, most)` likho.** `low` aur `high` $c$ lambai ke 1-D arrays hain aur `most` poora number hai. **`report` return karo**, ek integer array jisme $c$ rows aur 4 columns `missing`, `distinct`, `outside`, `verdict` hon, **aur phir `repeated`**. `table` ko mat badalna.

Tables lambi hain. Program case ki rows `copies` baar ek ke neeche ek likhta hai, yaani $N = n \cdot \text{copies}$, aur tumhara function lambi table par **ek hi baar** call karta hai. `table[i, j]` jaise ek-ek value padhna time khatam kar sakta hai; columns par loop theek hai.
