Airport ke pickup bay par cabs ek line me khadi hain. Shuru me `n` cabs hain, aage se peeche `1` se `n` tak number wali, aur cab `i` me `seats[i]` seats hain. Phir `q` events ek ek karke hote hain.

- `J s`: `s` seats wali nayi cab line ke **peeche** lagti hai. Use agla naya number milta hai (`n+1`, phir `n+2`, aur aage).
- `L c`: cab number `c` ghar chali jaati hai. Agar cab `c` line me nahi hai, to kuch nahi hota.
- `R g`: `g` logon ka group aata hai. Wo **sabse aage wali** wo cab lete hain jisme kam se kam `g` seats hain. Wo cab trip karke dobara line ke **peeche** lag jaati hai, usi number aur seats ke saath. Agar koi cab itni badi nahi, to group chala jaata hai aur line nahi badalti.

**Har `R` event ke liye batao ki kaunsi number ki cab li gayi aur us waqt uske aage kitni cabs khadi thi.** Agar koi cab fit nahi hoti, to `-1` batao.

Function `dispatch(seats, events)` likho jo ye reports kram se lautaye.
