`n` dishes ek tree banati hain. Dish `1` root hai, aur baaki har dish `i` se dish `parent[i]` tak ek cable hai.

Har cable ka ek effect `w` hai: usse guzarne wale signal ki strength `w` se badalti hai (negative loss, positive boost).

- **Strength `C` se badi ho jaye to turant `C` par kaat di jaati hai.**
- **`0` se kam ho jaye to signal kho jaata hai** aur wapas nahi aata. Theek `0` wala aage chalta hai.

`q` requests kram se sambhalo:

- `1 i w`: dish `i` ke upar wali cable ka effect ab `w` hai;
- `2 u v s`: strength `s` ka signal dish `u` se nikalkar tree path se dish `v` tak jaata hai.

**Har type 2 request ke liye pahunchne par strength batao, ya signal kho jaye to `-1`.**

Function `sendSignals(n, C, parent, w, queries)` likho (Python me: `send_signals`) jo ye jawab kram se lautaye.
