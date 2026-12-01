Hal kiye udaharan 1 se 3 sections 3 se 5 me hain. Yahan wo **hal kiye udaharan 4** ke saath bagal me hain, jo apna input padhta hai, taaki tum apna aazma sako.

| udaharan | sawaal | set ya map me key | kaunsa jaal dikhata hai |
|---|---|---|---|
| 1: Jhansi ki berths | lagataar berths ke blocks | value | har value se chalna: 8 ki jagah 23 steps |
| 2: Indore ka cinema | double bookings aur booked padosi | (row, col), packed | `r * 100 + c`: jhoothi double, 7 ki jagah 6 seats |
| 3: Nashik ka cold store | k ghanton me repeat ya kareebi reading | value, bucket | saada division -4 ko bucket -2 nahi, -1 me daalta hai |
| 4: Kochi ke wires | parallel wires | (dx, dy) / gcd, sign theek | sign theek kiye bina (2, 4) aur (-2, -4) alag ho jaate hain |

**Hal kiya udaharan 4.** Kochi ka ek electrician deewar ke plan par 8 seedhe wires banata hai, har ek (x1, y1) se (x2, y2) tak. **Wires ke kitne pairs parallel hain?**

2 wires tab parallel hain jab lines ki tarah unki directions same hon. To har wire ek key banta hai: (dx, dy) uske gcd se bhaag, sign theek karke. Ek map har key ke wires ginta hai.

8 wires ke kadam (2, 4), (-2, -4), (3, 0), (8, 0), (0, 5), (0, -7), (3, 6) aur (-2, 4) hain. Bhaag aur sign theek karne ke baad wo (1, 2), (1, 2), (1, 0), (1, 0), (0, 1), (0, 1), (1, 2) aur (1, -2) hain. To 4 directions hain, jinme 3, 2, 2 aur 1 wires hain.

c wires ka group c(c - 1)/2 pairs deta hai: 3 + 1 + 1 + 0 = 5 parallel pairs. 1 group me 2·10^5 wires hon to ye lagbhag 2·10^10 hai, to total 64 bits me rakho. Dhyaan do ki (-2, 4) (2, 4) ke parallel nahi hai: wo (1, -2) banta hai.

Apna input aazmao: pehli line me n, phir x1 y1 x2 y2 ki n lines, jahan 2 sire alag hon aur har coordinate -10^6 se 10^6 tak ho. 3 wires `0 0 1 1`, `2 2 5 5` aur `0 0 -3 -3` ke liye ye 1 direction, (1, 1), count 3 ke saath, aur 3 parallel pairs print karta hai.

> **Note:** Program groups ko us order me print karta hai jisme wo pehli baar aate hain. Java me `LinkedHashMap` aur C++ me alag `order` list wo order rakhte hain, to dono languages same lines print karti hain.
