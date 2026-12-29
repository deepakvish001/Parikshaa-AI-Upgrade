Us tool mein **bug dhoondho** jo batata hai ki har ReLU layer ke kitne units dead hain (har input par 0 dete hain). Data ek saath memory mein nahi aata, isliye batches mein padha jaata hai.

`layers` `(W, b)` pairs ki list hai. $p$ inputs aur $q$ units wali layer mein `W` ka shape $(p, q)$ aur `b` ka $(q,)$ hai. Ek row $h$ layer se aise guzarti hai:

$$h \leftarrow \max(0, \; h W + b)$$

unit by unit, aur result agli layer mein jaata hai. `batches` 2-D arrays ki list hai, har input ki ek row; batches mein rows ki ginti alag ho sakti hai.

**`dead_shares(batches, layers)` ko:**

- har batch ki har row saari layers se guzaarni hai;
- unit ko dead tab maanna hai jab poore data set ki **saari** rows par, saare batches milakar, uska output 0 ho;
- har layer ke liye dead units ki ginti, units ki ginti se divide karke, return karni hai.

Inputs ko mat badalna.

**Log kya dekhte hain.** Same network aur data par batch size badalne se report badal jaati hai. Sab ek batch mein ho to shares sahi hain. Ek row ke batches mein tool kehta hai lagbhag sab dead hai, jabki network bahut achha chalta hai.

**Dhoondho kya galat hai aur `dead_shares` theek karo.**
