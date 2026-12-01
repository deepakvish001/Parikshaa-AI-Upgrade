Chalo seminar hall ki 8 requests, `[4,7] [1,3] [6,8] [10,13] [2,5] [8,10] [3,9] [7,11]`, par activity selection haath se chalaate hain. Program pehle unhe end se sort karta hai: `[1,3] [2,5] [4,7] [6,8] [3,9] [8,10] [7,11] [10,13]`. Phir 1 pass har ek ka faisla karta hai.

| talk | start | pehle lastEnd | start >= lastEnd? | kaam | baad me lastEnd | taken |
|---|---|---|---|---|---|---|
| `[1,3]` | 1 | -1 | haan | lo | 3 | 1 |
| `[2,5]` | 2 | 3 | nahi | chhodo | 3 | 1 |
| `[4,7]` | 4 | 3 | haan | lo | 7 | 2 |
| `[6,8]` | 6 | 7 | nahi | chhodo | 7 | 2 |
| `[3,9]` | 3 | 7 | nahi | chhodo | 7 | 2 |
| `[8,10]` | 8 | 7 | haan | lo | 10 | 3 |
| `[7,11]` | 7 | 10 | nahi | chhodo | 10 | 3 |
| `[10,13]` | 10 | 10 | haan | lo | 13 | 4 |

Table me 3 cheezein dekho.

- **Input ka order maayne nahi rakhta.** Input me `[4,7]` pehle aaya, par sort `[1,3]` ko pehle rakhta hai kyunki wo pehle khatam hoti hai. Greedy talks ko hamesha end ke order me hi dekhta hai.
- **`lastEnd` sirf badhta hai**, aur hamesha li gayi aakhri talk ka end hota hai. Chhodi gayi talk use kabhi nahi badalti. `[3,9]` jaldi shuru hone ke baawajood chhoot jaati hai: wo 3 par shuru hoti hai, hall ke 7 par khaali hone se pehle.
- **Chhoona allowed hai.** Aakhri talk 10 par shuru hoti hai, usi minute jab `[8,10]` khatam hoti hai, aur `10 >= 10` use le leta hai. `>=` ki jagah `>` ho to jawab 3 hota.

Dry-run program sorted order, har talk ki 1 line aur result ki 1 line print karta hai. Player me chamakti cell wo talk hai jiska faisla ho raha hai, tick wali cells li gayi hain aur fiki cells chhodi gayi hain. Play dabane se pehle table ke aakhri 4 columns dhak do aur unhe khud bharo.
