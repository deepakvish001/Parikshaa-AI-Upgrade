Chalo 3 items ke liye subset sums ka table bharein jinka wazan 4, 7 aur 2 hai. Item i bit i hai. Rule `sum[m] = sum[m ^ low] + w[i]` hai, jahan low m ka sabse neeche ka set bit hai aur i uska index. Hum `sum[0] = 0` se shuru karte hain aur m = 1, 2, ..., 7 chalte hain.

| m | bits | low | item i | m ^ low | sum[m] |
|---|---|---|---|---|---|
| 1 | `001` | 1 | 0 | 0 | 0 + 4 = 4 |
| 2 | `010` | 2 | 1 | 0 | 0 + 7 = 7 |
| 3 | `011` | 1 | 0 | 2 | 7 + 4 = 11 |
| 4 | `100` | 4 | 2 | 0 | 0 + 2 = 2 |
| 5 | `101` | 1 | 0 | 4 | 2 + 4 = 6 |
| 6 | `110` | 2 | 1 | 4 | 2 + 7 = 9 |
| 7 | `111` | 1 | 0 | 6 | 9 + 4 = 13 |

Table 0, 4, 7, 11, 2, 6, 9 aur 13 par khatam hota hai. 1 haath se check karo: mask 6 items 1 aur 2 hai, aur 7 + 2 = 9.

Table me dekhne layak 3 baatein:

- **Look-up hamesha baayen jaata hai.** `m ^ low` m se chhota hai, to wo pehle bhara gaya. Isiliye 1 se upar ka seedha loop chalta hai, bina recursion ke.
- **Har odd m item 0 use karta hai.** Odd number ka sabse neeche ka bit bit 0 hai, to row m − 1 dekhti hai. Even masks ek upar wala item girate hain.
- **Har mask par 1 step.** Dheema tareeka 8 masks me se har ek ke 3 bits dekhta. Yahan har mask 1 addition leta hai. n = 20 ke liye ye 2 · 10^7 ki jagah lagbhag 10^6 steps hai.

Dry-run program sum[0] ki 1 line, har mask ki 1 line aur aakhir me poora table print karta hai. Player me cells table ki 8 entries hain, baayen sum[0] se daayen sum[7] tak. Chamakta cell abhi bhari entry hai. m ke bits bhi dikhte hain, bit 2 baayen. Play dabane se pehle upar ke table ka aakhri column dhak do aur use khud bharo.
