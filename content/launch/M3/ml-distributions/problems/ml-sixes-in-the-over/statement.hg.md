Practice session mein ek batter $n$ balls khelta hai. Har ball ka chhakka banne ka chance $p$ hai, aur koi ball doosri ball ka chance nahi badalti. $K$ session ke chhakkon ki ginti hai.

$j$ chhakke aur $n - j$ baaki balls ke ek tay kram ka chance $p^j (1 - p)^{n - j}$ hai. Aise $\frac{n!}{j! \, (n - j)!}$ kram hain, jahan $n!$ ka matlab $1 \cdot 2 \cdot 3 \cdots n$ hai aur $0! = 1$. Isliye

$$P(K = j) = \frac{n!}{j! \, (n - j)!} \cdot p^j \cdot (1 - p)^{n - j}$$

Yahan $0^0$ ko 1 maano: $p = 0$ ho to pakka 0 chhakke, aur $p = 1$ ho to pakka $n$.

**`six_chances(n, p, k)` likho.** `n` integer hai, `p` 0 se 1 tak ka float (dono sire ho sakte hain), aur `k` un ginti ka 1-D integer array jinke baare mein poocha hai. `k` jitne lambe do float arrays return karo:

- **theek** `k[i]` chhakkon ka chance, $P(K = k_i)$;
- **kam se kam** `k[i]` chhakkon ka chance, $P(K \ge k_i)$, jisme khud `k[i]` bhi shaamil hai.

`n` se badi ginti ho hi nahi sakti: dono chance 0 hain. `n` hazaaron mein ho sakta hai, aur jawab tab bhi sahi hone chahiye. `k` ko mat badalna.
