Worked example 5 apne tests input se padhta hai. Ye sabse mushkil aam pattern hai: wo sabse chhoti window jisme zaroori items ki poori list ho.

Chennai ki ek canteen me counters ek line me hain, har ek ka ek letter: D dal, R roti, S sabzi, C curd, P papad. Ek thali ko kuch letters chahiye, repeats ke saath: `RRD` ko 2 rotiyan aur 1 dal chahiye. Lagaatar counters ka sabse chhota run dhoondho jisme ye sab hon.

State 1 table aur 1 number hai:

- `want[c]` need me c ki ginti se shuru hota hai. c aaye to `want[c]--`. c jaaye to `want[c]++`.
- `missing` batata hai ki window me abhi kitne zaroori letters kam hain. Ye need ki lambai se shuru hota hai.

Jab c aaye aur `want[c]` 0 se upar tha, to wo copy zaroori thi: `missing--`. Jab c jaaye aur `want[c]` 0 se upar ho jaaye, to ek zaroori copy gayi: `missing++`. Window tab achhi hai jab `missing == 0`, aur hum jab tak wo achhi hai tab tak sikodte hain.

| test | need | jawab | kya jaanchta hai |
|---|---|---|---|
| 1 | `DRS` | counters 6-8 `RDS` | baad ki, chhoti window jeetti hai |
| 2 | `RRD` | counters 5-7 `RRD` | need me repeats |
| 3 | `DK` | none | aisa letter jo hai hi nahi |
| 4 | `SRD` | counters 1-3 `DRS` | poori line |
| 5 | `R` | counters 3-3 `R` | 1 letter ki need |

Test 1 me window pehli baar counters 1 se 5 par saare 3 letters rakhti hai. Sikodne se P jaata hai aur `SDCR` milta hai. S hataane se ek zaroori letter chala jaata, to shrink ruk jaata hai. Baad me counters 6 se 8 par `RDS` chhota hai aur jeetta hai.

> **Note:** `missing` tabhi badalta hai jab koi count 0 paar kare, bilkul pichhle chapter ke `kinds` ki tarah.
