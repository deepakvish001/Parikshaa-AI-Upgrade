**Har order ke liye sirf cards `l` se `r` me wo card batao jiske paas ticket `t` hai.** Agar in cards me ek bhi ticket nahi hai, to jawab `-1` hai.

- `n` cards ek line me hain. Card `i` ke paas `w_i` tickets hain.
- Order me number `d` milta hai, aur `t = d % S`, jahan `S` cards `l..r` ke tickets ka total hai.
- Tickets `0` se gine jaate hain. Pehle `w_l` tickets card `l` ke hain, agle `w_(l+1)` tickets card `l+1` ke, aur aise hi aage.

Function `pickCards(weights, orders)` likho (Python aur C me: `pick_cards`) jo har order ke liye ek card number lautaye.
