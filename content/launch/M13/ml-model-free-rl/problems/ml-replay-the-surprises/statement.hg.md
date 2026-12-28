Samosa stall ka ek helper program andaza lagata hai ki order kitne minute lega. Use `n` purane orders yaad hain, 0 se numbered. Har ek ka use aakhri **error** $e_i$ pata hai: andaza minus sach, positive ya negative. Ab wo purane orders par dobara practice karta hai, aur jinka andaza kharab tha unhe zyada baar dekhna chahta hai.

**Priority.** Order $i$ ki priority $p_i$ hai aur chune jaane ka chance $P_i$:

$$p_i = (|e_i| + \varepsilon)^{\alpha}, \quad P_i = \frac{p_i}{S}, \quad S = \sum_i p_i$$

$\alpha = 0$ ho to saare orders barabar hain.

**Chunna.** Ek round `k` orders chunta hai. Priorities ko 0 se $S$ tak ki line par saath saath rakho, order 0 sabse pehle. Line ko `k` barabar tukdon mein kaato aur har tukde se ek nishaan lo. $j = 0, 1, \dots, k - 1$ ke liye, diye gaye number $u_j$ ke saath:

$$m_j = (j + u_j) \cdot \frac{S}{k}$$

Wo pehla order chuna jaata hai jiska running sum, yaani $p_0 + \dots + p_i$, nishaan $m_j$ se **bada** hai. Ek order ek round mein do baar bhi chuna ja sakta hai.

**Weights.** Jo orders zyada baar dikhte hain unhe seekhne mein kam ginna chahiye. Pick $j$, jo order $i$ hai, ka weight ye hai:

$$w_j = \frac{(n \, P_i)^{-\beta}}{\text{largest such value among the k picks of this round}}$$

yaani is round ke picks mein aisi sabse badi value se bhaag.

**Round ke baad** helper practice kar chuka hai aur har pick ka naya error hai: `fresh[r, j]` us order ka error ban jaata hai jise round $r$ mein nishaan $j$ ne chuna. Ek order ek se zyada baar chuna gaya ho to uska **aakhri** naya error rehta hai. Agla round nayi priorities leta hai; round ke andar wo nahi badalti.

**`replay_rounds(errors, alpha, beta, eps, u, fresh)` likho.** `errors` ki length `n` hai; `u` aur `fresh` ka shape `(R, k)` hai, har round ki ek row. Picks (integers) aur weights return karo, dono ka shape `(R, k)`. Inputs ko mat badalna.
