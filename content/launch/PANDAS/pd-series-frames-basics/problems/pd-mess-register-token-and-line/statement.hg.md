Mess register ek table hai jisme columns `name` aur `amount` hain. **Iska index har student ka token number hai.** Tokens sab alag hain, par order mein nahi, isliye token `3` ka line 3 par hona zaruri nahi.

Warden ek saath teen cheezein poochhta hai:

- **token se:** token `a` ki row se token `b` ki row tak ke naam, dono shaamil. Register mein token `a` kabhi token `b` se neeche nahi hota;
- **line se:** line `p` se line `q` tak ke naam, dono shaamil, jahan pehli line number `1` hai;
- token `x` wale student ka `amount`.

**Function `look_up(df, a, b, p, q, x)` likho** jo ye teen jawab lautaye: naamon ki ek Series, naamon ki doosri Series aur ek number. Register ka order rakho.
