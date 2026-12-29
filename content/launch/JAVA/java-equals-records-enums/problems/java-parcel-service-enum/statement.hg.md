Enum `Service` likho, ye constants isi order mein. Har ek apne do numbers rakhta hai, aur `int cost(int grams)` rupees mein price deta hai: fixed charge plus **har shuru hue 100 grams** ke block ka charge (101 grams 2 blocks).

| Service | fixed | per block |
|---|---|---|
| `POSTCARD` | 6 | 0 |
| `LETTER` | 12 | 3 |
| `PARCEL` | 40 | 8 |

Program har item ka service name aur weight padhta hai, `Service.valueOf` se constant dhoondta hai aur cost print karta hai, ya naam constant na ho to `unknown`. Ant mein `Service.values()` par chal kar har naam uske items ki ginti ke saath print karta hai.
