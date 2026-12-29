**Har type `4` sawaal ke liye `x` ke group me students ki ginti, aur poori class me groups ki ginti print karo.** Bina student wala group nahi ginta.

`n` students akele-akele groups se shuru karte hain. Chaar cheezein ho sakti hain:

- `1 x y`: `x` ka group aur `y` ka group merge hote hain. Pehle se ek group hon to kuch nahi hota.
- `2 x y`: student `x` **akela** apna group chhodkar `y` ke group me jaata hai. Baaki saath rehte hain. `x` aur `y` pehle se ek group me hon to kuch nahi hota.
- `3 x`: student `x` akela apna group chhodkar naya akele ka group banata hai. `x` pehle se akela ho to kuch nahi badalta.
- `4 x`: `x` ke baare me sawaal.

`groupLedger(n, events)` likho (Python aur C me: `group_ledger`) jo har sawaal ke liye dono numbers lautaye.
