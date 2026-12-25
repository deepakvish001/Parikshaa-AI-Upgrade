Ek railway parcel office mein kuch parcels wait kar rahe hain aur trains ki ek list hai. Parcel apne city par rukne wali **kisi bhi** train se ja sakta hai, isliye loading sheet mein same city wale har (parcel, train) pair ki ek line hoti hai.

DataFrame `parcels` ke columns `parcel`, `city`, `weight` hain. Parcel numbers sab alag hain. DataFrame `trains` ke columns `train`, `city` hain: ek row batati hai ki ye train is city par rukti hai. Clerk ne kabhi kabhi same row do baar type kar di hai; wo phir bhi ek hi stop hai.

**`loading_sheet(parcels, trains)` likho.** Har us city ke liye ek row wala DataFrame return karo jiska kam se kam ek parcel **aur** kam se kam ek train ho, columns isi order mein:

- `city`
- `parcels`: is city ke liye kitne parcels wait kar rahe hain
- `trains`: kitni alag trains wahan rukti hain
- `lines`: loading sheet ki kitni lines is city ki hain
- `weight`: is city ke parcels ka total weight, **har parcel ek hi baar gina jaaye**

Rows ko `lines` ke hisaab se lagao, sabse badi pehle. Barabar `lines` wali cities alphabetical order mein aayengi. Function ke aas paas ka program rows print karta hai.
