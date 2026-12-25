Ek treasury ke counters do ring roads par hain, ek andar wali aur ek bahar wali. Dono rings me `n` stops hain, to `2n` counters hain.

Column `i` paanch numbers `p s w g h` se bataya jata hai:

- `p` andar wale counter ka balance hai aur `s` bahar wale ka. Positive balance **spare** cash hai; negative balance `−x` ka matlab counter ko `x` **chahiye**.
- `w` in do counters ke beech ki road par zyada se zyada kitna cash ja sakta hai.
- `g` aur `h` stop `i` se stop `i + 1` tak andar aur bahar wali ring road ki limits hain (stop `n` wapas stop `1` se juda hai).

Har road limit us par chalne wale total cash ki hai, kisi bhi direction me. Cash kisi bhi counter se guzar sakta hai. Counter ko zyada se zyada utna milta hai jitna chahiye, aur wo zyada se zyada apna spare deta hai.

`q` changes hain. Har change ek column ke paancho numbers badal deta hai aur aage ke changes ke liye bana rehta hai. **Har change ke baad, zyada se zyada kitni total zaroorat poori ho sakti hai, batao.**

Function `bestDeliveries(columns, changes)` likho (Python aur C me: `best_deliveries`) jo har change ki ek value lautaye.
