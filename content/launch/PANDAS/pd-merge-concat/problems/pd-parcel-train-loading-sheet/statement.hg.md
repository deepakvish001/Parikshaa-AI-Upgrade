Loading sheet me same city wale har (parcel, train) pair ki ek line hoti hai. Har city ke liye us sheet ka summary banao. Parcel apne city par rukne wali **kisi bhi** train se ja sakta hai.

- `parcels` ek DataFrame hai jiske columns `parcel`, `city`, `weight` hain. Parcel numbers sab alag hain.
- `trains` ek DataFrame hai jiske columns `train`, `city` hain: ek row batati hai ki ye train is city par rukti hai. Same row do baar ho sakti hai; wo phir bhi ek hi stop hai.

**`loading_sheet(parcels, trains)` likho.** Har us city ke liye ek row wala **DataFrame return karo** jiska kam se kam ek parcel **aur** kam se kam ek train ho, columns isi order me:

- `city`
- `parcels`: is city ke liye kitne parcels wait kar rahe hain
- `trains`: kitni alag trains wahan rukti hain
- `lines`: loading sheet ki kitni lines is city ki hain
- `weight`: is city ke parcels ka total weight, **har parcel ek hi baar gina jaaye**

Rows ko `lines` ke hisaab se lagao, sabse badi pehle. Barabar `lines` wali cities alphabetical order me aayengi. Function ke aas paas ka program rows print karta hai.
