Ek chequered kapde me `n` warp dhaage (lambai wale) aur `m` weft dhaage (chaudai wale) hain, har ek laal ya safed. Uske squares ke baare me demands ek ek karke aati hain. **Har demand ke baad batao ki saari accepted demands poori karne ke liye kam se kam kitne dhaage dobara rangne padenge. Reject hui demand ke liye uski jagah `-1` do.**

- Square `(r, c)` wahan hai jahan warp dhaaga `r`, weft dhaage `c` ko cross karta hai.
- Dobara rangne se dhaage ka rang badal jaata hai (swap).
- Square ka look tab badalta hai jab uske do dhaagon me se **theek ek** dobara ranga jaye. Dono range jayein ya koi nahi, to look wahi rehta hai.
- Demand `(r, c, f)` kehti hai: square `(r, c)` badalna chahiye (`f = 1`) ya waisa hi rehna chahiye (`f = 0`).
- Jo demand pehle accept ki hui saari demands ke saath poori nahi ho sakti, wo **reject** hoti hai, aur bhula di jaati hai.

Function `redye(n, m, demands)` likho jo har demand ke liye ek number lautaye.
