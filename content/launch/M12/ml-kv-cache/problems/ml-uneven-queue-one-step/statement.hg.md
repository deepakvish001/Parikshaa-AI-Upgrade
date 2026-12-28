Ek server `b` chats ko ek saath jawab deta hai (yahan CPU par simulated). Unke prompts ki lambai alag alag hai, aur kuch jawab doosron se pehle khatam hote hain. Saari chats ek hi cache share karti hain jo ek baar reserve hua tha: `K` aur `V`, dono ka shape `(b, T, d)`. Row `r` mein sirf pehle `lens[r]` slots mein asli keys aur values hain. **Baaki saare slots mein** purani chats ka **kachra** hai.

Ek step mein har active chat ko ek naya token milta hai, lambai `d` ka ek vector. Active row $r$ aur uske naye vector $x_r$ ke liye:

1. Row vectors $q = x_r W_q$, $k = x_r W_k$, $v = x_r W_v$ nikalo.
2. $k$ aur $v$ ko `K` aur `V` ki row $r$ ke slot `lens[r]` mein likho, phir `lens[r]` ko 1 badhao.
3. $q$, har key aur har value ko `h` heads mein kaato: head 0 pehle $d/h$ numbers leta hai, head 1 agle $d/h$, aur aise hi aage. Head $c$ ke liye, **isi row** ke asli slots $j$ par (naya wala samet):
   $$o^{(c)} = \sum_{j} a_j v_j^{(c)}, \quad a_j = \frac{\exp(q^{(c)} \cdot k_j^{(c)} / \sqrt{d/h})}{\sum_{l} \exp(q^{(c)} \cdot k_l^{(c)} / \sqrt{d/h})}$$
4. `h` heads ke outputs ko kram se jodkar lambai $d$ ka ek vector $o$ banao. Row ka output $o W_o$ hai.

Jo row **active nahi** hai wo ruk chuki hai: uska output saara zero hai, aur `K`, `V` aur `lens` mein uska hissa waisa hi rehta hai.

**`one_step(K, V, lens, active, x, Wq, Wk, Wv, Wo, h)` likho.** `lens` integer array hai aur `active` boolean array, dono ki lambai `b`; `x` ka shape `(b, d)` hai; chaaron matrices ka shape `(d, d)` hai. `K`, `V` aur `lens` ko **in place** badlo aur outputs return karo, shape `(b, d)`. Active row mein ek khaali slot hamesha hota hai. Saari rows par ek saath kaam karo, batch par loop ke bina.

Function ke aas paas ka program cases padhta hai, cache ko prompts se bharta hai (baaki jagah kachra), aur tumhara function step by step call karta hai: row `r` mein `p` tokens ka prompt aur `g` naye tokens hain, aur wo pehle `g` steps mein active hai. Token number table `E` ki ek row ko batata hai. Ant mein wo har row ke liye uski lambai aur saare steps ke outputs ka sum print karta hai.
