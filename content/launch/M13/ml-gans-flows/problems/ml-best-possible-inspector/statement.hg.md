Bins mein baate asli aur nakli prints ke liye sabse achha discriminator, uska score aur dono distributions ke beech ki doori nikaalo.

**`best_inspector(real, fake)` likho.** Dono arrays ka shape `(w, K)` hai: har row ek workshop, `K` bins mein prints ke **counts**, shares nahi. Dono rows ke total alag ho sakte hain. Ek workshop mein $p_k$ aur $q_k$ bin $k$ mein asli aur nakli prints ke shares hain.

Inspector har bin ke liye 0 se 1 tak $d_k$ batata hai, uska bharosa ki wahan ka print asli hai. Uska score hai

$$V(d) = \sum_{k=1}^{K} \left( p_k \log d_k + q_k \log(1 - d_k) \right)$$

Share 0 wala term 0 gina jaata hai. Wo $d$ dhundho jo $V$ ko **sabse bada** kare.

$m_k = (p_k + q_k) / 2$ ke saath:

$$J = \frac{1}{2}\sum_{k=1}^{K} p_k \log \frac{p_k}{m_k} + \frac{1}{2}\sum_{k=1}^{K} q_k \log \frac{q_k}{m_k}$$

Yahan bhi share 0 wala term 0 hai. Doori $\sqrt{J}$ hai. `log` natural hai.

**Teen arrays return karo:** best $d$ `(w, K)`, usse mili value $V$ `(w,)`, aur $\sqrt{J}$ `(w,)`. Jis bin mein na asli print ho na nakli, wahan `0.5` do. Inputs ko mat badalna.
