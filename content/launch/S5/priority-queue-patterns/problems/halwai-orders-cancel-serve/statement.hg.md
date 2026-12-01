Varanasi ke Ramesh Halwai shaadiyon aur poojaon ke liye mithai ke bade orders lete hain. Din bhar orders aate rehte hain, aur kuch grahak cancel karne ke liye wapas phone karte hain. Jab bhi mithai ka ek batch taiyaar hota hai, Ramesh use **sabse bade active order** ko dete hain, kyunki wo grahak sabse zyada deta hai.

Orders jodne ke kram me 1, 2, 3, ... numbered hote hain. Tumhe `q` commands milte hain, har line par ek:

- `a x`: `x` rupaye ka naya order aata hai. Use agla number milta hai.
- `c id`: order `id` ka grahak cancel karta hai. Agar wo order pehle hi serve ya cancel ho chuka hai, to **kuch nahi hota**.
- `s`: ek batch taiyaar hai. **Sabse badi rakam** wala active order serve karo; agar kai ki rakam same hai, to **chhote number** wala. Uska number print karo, aur ab wo active nahi. Agar koi order active nahi, to `EMPTY` print karo.
- `n`: **active orders ki ginti** print karo, jo na serve hue na cancel.

**Commands kram se chalao aur har `s` aur `n` command ka jawab print karo, har line par ek.**

Chaar functions likho: `addOrder(x)`, `cancelOrder(id)`, `serveNext()` (ye serve hua number lautata hai, ya `EMPTY` ke liye -1) aur `activeCount()`. Python aur C me naam `add_order`, `cancel_order`, `serve_next` aur `active_count` hain.
