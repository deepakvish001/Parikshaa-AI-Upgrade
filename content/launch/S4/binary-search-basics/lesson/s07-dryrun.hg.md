Chalo template haath se chalaate hain. Ek sleeper coach me 12 booked berths hain, sorted: `3 8 14 21 27 33 40 46 52 59 65 71`, indices 0 se 11 par. Hum 46 dhoondhte hain, jo hai, aur 20, jo nahi hai. **Har search kaunse beech dekhta hai?**

| search | lo | hi | mid | a[mid] | faisla |
|---|---|---|---|---|---|
| 46 | 0 | 11 | 5 | 33 | 33 < 46, daayen jao: lo = 6 |
| 46 | 6 | 11 | 8 | 52 | 52 > 46, baayen jao: hi = 7 |
| 46 | 6 | 7 | 6 | 40 | 40 < 46, daayen jao: lo = 7 |
| 46 | 7 | 7 | 7 | 46 | index 7 par mila |
| 20 | 0 | 11 | 5 | 33 | 33 > 20, baayen jao: hi = 4 |
| 20 | 0 | 4 | 2 | 14 | 14 < 20, daayen jao: lo = 3 |
| 20 | 3 | 4 | 3 | 21 | 21 > 20, baayen jao: hi = 2 |
| 20 | 3 | 2 | - | - | lo > hi: -1 lautao |

Table me 3 cheezein dekho.

- **Beech neeche round hota hai.** lo = 6 aur hi = 7 ke saath `6 + (7 - 6) / 2` 6 hai, 7 nahi. Hamare template me ye theek hai, kyunki dono moves `mid` ko chhodte hain.
- **Range hamesha chhoti hoti hai.** Uska size 46 ke liye 12, 6, 2, 1 jaata hai, aur 20 ke liye 12, 5, 2, 0. 1 cell wali range, `lo 7 hi 7`, bhi check hoti hai: isiliye loop `lo <= hi` kehta hai.
- **20 wala search `lo = 3` par khatam hota hai.** 3 values 20 se chhoti hain (3, 8 aur 14), aur index 3 wahi jagah hai jahan 20 daala jaata. Ye template section wala bonus hai, aur wahi insertion point jise Java −(3 + 1) = −4 me pack karta hai.

Dry-run program har probe ke liye 1 line print karta hai aur jab range khaali hoti hai tab 1 line. Player me chamakta cell `mid` hai, fiki cells `[lo, hi]` ke bahar hain aur pehle hi phenki ja chuki hain, aur tick wala cell match hai. Play dabane se pehle table ke aakhri 3 columns dhak do aur khud bharo.
