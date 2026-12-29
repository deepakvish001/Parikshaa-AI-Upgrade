Har axis par alag curvature wale quadratic par gradient descent ka analysis karo.

$$f(w) = \frac{1}{2} \sum_{i} a_i (w_i - b_i)^2$$

axis $i$ par curvature $a_i > 0$ aur bottom $b_i$. Size $s$ ka step $w \leftarrow w - s \nabla f(w)$ hai.

**`valley_report(a, b, w0, c, s, k)` likho.** `a`, `b`, `w0`, `c` same lambai ke 1-D float arrays, `s` float, `k` integer.

**Chaar numbers return karo:**

1. `jumps`: `w0` se size `s` ke `k` steps chalo. Ek axis par step jump hai jab $w_i - b_i$ step se pehle 0 se upar aur baad me 0 se neeche ho, ya ulta. Saare axes milakar gino, exact arithmetic me: kuch 0 par round ya overflow nahi.
2. `best_step`: size $s$ ka step har $|w_i - b_i|$ ko ek factor se guna karta hai. `best_step` saare axes me sabse bade factor ko sabse chhota karta hai.
3. `best_factor`: wo sabse chhota sabse bada factor.
4. `scaled_factor`: axis $i$ ko nayi unit me naapo, $w_i = c_i u_i$, aur $u_i$ par descent karo. Us problem ka `best_factor` do.

Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
