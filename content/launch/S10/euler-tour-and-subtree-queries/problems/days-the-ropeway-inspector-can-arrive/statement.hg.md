Wo saare din nikaalo jin par station `v` check ho sakta hai.

- `n` stations tree banate hain. Station `1` base hai; har doosra station `u` `parent[u]` se juda hai.
- Har din ek naya station check hota hai, din 1 par station `1`.
- **Inspector kisi branch me ghuse to us branch ke saare stations bahar ke kisi station se pehle check hote hain.** Har station par wo chun sakti hai ki kaunsi unchecked branch me pehle jaaye. Wapas chalne me din nahi lagta.

Base par do branches hon to wo ek poori karke doosri karti hai, kisi bhi order me.

**Saare mumkin orders me wo har din number batao jis par station `v` check ho sakta hai.**

Function `arrivalDays(n, parent, v)` likho (Python aur C me: `arrival_days`) jo ye din numbers badhte order me lautaye.
