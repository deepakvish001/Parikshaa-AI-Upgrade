Orders judne ke order me 1, 2, 3, ... numbered hain. `q` commands process karo:

- `a x`: `x` rupaye ka naya order aata hai aur agla number paata hai;
- `c id`: order `id` cancel. Pehle se serve ya cancel ho to **kuch nahi hota**;
- `s`: **sabse badi rakam** wala active order serve karo (barabari me **chhota number**). Uska number print karo; wo ab active nahi. Koi active na ho to `EMPTY`;
- `n`: **active orders ki ginti** print karo (na serve hue, na cancel).

**Har `s` aur `n` command ka jawab print karo, ek line me ek.**

Chaar functions likho: `addOrder(x)`, `cancelOrder(id)`, `serveNext()` (serve hua number lautaata hai, `EMPTY` ke liye -1) aur `activeCount()`. Python aur C me naam `add_order`, `cancel_order`, `serve_next` aur `active_count` hain.
