`q` changes me se har ek ke baad batao ki cash ki zyada se zyada kitni total zaroorat poori ho sakti hai.

Do ring roads hain, andar aur bahar wali, dono me `n` stops, yaani `2n` counters. Column `i` paanch numbers `p s w g h` hai:

- `p` andar wale counter ka balance hai aur `s` bahar wale ka. Positive balance **spare** cash hai; negative balance `−x` ka matlab counter ko `x` **chahiye**.
- `w` in do counters ke beech ki road par zyada se zyada kitna cash ja sakta hai.
- `g` aur `h` stop `i` se stop `i + 1` tak andar aur bahar wali ring road ki limits hain (stop `n` stop `1` se juda hai).

Road limit us par chalne wale total cash ki hai, kisi bhi direction me. Cash kisi bhi counter se guzar sakta hai. Counter ko zyada se zyada utna milta hai jitna chahiye, aur wo zyada se zyada apna spare deta hai.

Har change ek column ke paancho numbers badalta hai aur aage ke changes ke liye bana rehta hai.

Function `bestDeliveries(columns, changes)` likho (Python aur C me: `best_deliveries`). **Har change ki ek value return karo.**
