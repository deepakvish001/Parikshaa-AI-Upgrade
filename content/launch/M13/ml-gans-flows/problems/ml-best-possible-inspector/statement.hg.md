Asli aur nakli prints ko unki ink ke shade se $K$ bins mein baanta gaya hai. Ek workshop ke liye $p_k$ asli prints ka wo hissa hai jo bin $k$ mein hai aur $q_k$ nakli prints ka hissa, isliye $p$ aur $q$ dono ka sum 1 hai.

Inspector ko sirf bin dikhta hai. Har bin ke liye wo 0 se 1 tak ek number $d_k$ batata hai, uska bharosa ki us bin ka print asli hai. Uska score hai

$$V(d) = \sum_{k=1}^{K} \left( p_k \log d_k + q_k \log(1 - d_k) \right)$$

Jis term ka hissa 0 hai wo 0 gina jaata hai, uska logarithm kuch bhi ho. Humein wo $d$ chahiye jo $V$ ko **jitna ho sake utna bada** kare.

Humein ek number bhi chahiye jo bataye ki dono hisse kitne alag hain. $m_k = (p_k + q_k) / 2$ ke saath,

$$J = \frac{1}{2}\sum_{k=1}^{K} p_k \log \frac{p_k}{m_k} + \frac{1}{2}\sum_{k=1}^{K} q_k \log \frac{q_k}{m_k}$$

yahan bhi 0 hisse wala term 0 hai. Doori $\sqrt{J}$ hai.

**`best_inspector(real, fake)` likho.** Dono arrays ka shape `(w, K)` hai: ek row ek workshop, jisme prints ki **ginti** hai, hisse nahi. Ek workshop ki dono rows ka total alag ho sakta hai. Teen arrays return karo: sabse achha $d$ shape `(w, K)` ka, uski value $V$ shape `(w,)` ki, aur doori $\sqrt{J}$ shape `(w,)` ki.

Jis bin mein na asli print hai na nakli, wahan koi bhi $d_k$ barabar achha hai; wahan `0.5` return karo. `log` natural logarithm hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
