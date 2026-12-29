Ek robot Dyna-Q+ se action values seekhta hai: har asli step ke baad wo `K` yaad kiye steps bhi rehearse karta hai.

**`rehearse(S, A, steps, picks, alpha, gamma, kappa)` likho.** `steps` integer array `(n, 4)`, `picks` float array `(n, K)`: row `i` step `i + 1` ki hai. Places (`S`) aur buttons (`A`) 0 se numbered.

Wo $Q$, `(S, A)`, pehle zeros, rakhta hai, aur ek **memory**: har try kiye (place, button) ke liye **pichhli** baar ka reward aur agla place, aur us step ka number.

Asli steps $t = 1, 2, \dots$ hain; row `(s, a, r, z)`: $s$ par button $a$ ne $r$ diya aur $z$ par le gaya; `z` = `-1` matlab delivery ho gayi, aage kuch nahi. Har row ke liye:

1. **Seekho**:

$$Q[s, a] \leftarrow Q[s, a] + \alpha \, (r + \gamma \max_b Q[z, b] - Q[s, a])$$

 $z$ `-1` ho to $\gamma$ wala hissa hata do.
2. Step ko memory mein **likho**.
3. `K` baar, ek ke baad ek, **rehearse** karo. Memory mein $m$ alag pairs hon, **pehli** baar try hone ke order mein, to agla number $u$ index `int(u * m)` chunta hai. Uske yaad kiye result se usi rule se seekho, reward ho

$$r + \kappa \sqrt{t - \text{last}}$$

 jahan $\text{last}$ wo step hai jab ye pair aakhri baar asli mein try hua. Rehearsal try nahi hai: wo sirf $Q$ badalta hai.

**$Q$ return karo.** Inputs ko mat badalna.
