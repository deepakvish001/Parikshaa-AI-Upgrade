Cabs ek line me khadi hain. Shuru me `n` cabs hain, aage se peeche `1` se `n` number; cab `i` me `seats[i]` seats hain. Phir `q` events hote hain:

- `J s`: `s` seats wali nayi cab **peeche** lagti hai, agle naye number (`n+1`, phir `n+2`, aur aage) ke saath.
- `L c`: cab number `c` ghar jaati hai. Line me na ho to kuch nahi.
- `R g`: `g` logon ka group **sabse aage wali** wo cab leta hai jisme kam se kam `g` seats hain. Wo cab phir **peeche** lagti hai, usi number aur seats ke saath. Koi cab itni badi nahi to group chala jaata hai, line nahi badalti.

**Har `R` event ke liye batao ki kaunsi number ki cab li gayi aur us waqt uske aage kitni cabs thi.** Koi cab fit na ho to `-1`.

Function `dispatch(seats, events)` likho jo ye reports kram se lautaye.
