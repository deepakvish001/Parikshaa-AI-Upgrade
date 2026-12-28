Archive mein kai bhashaon ke akhbaar hain, sab Roman letters mein chhape, aur cleaning team har bhasha ka alag dher chahti hai. Kuch lines par pehle se label laga hai. **Baaki par label lagao.**

Ye *bar tak pahuncho* wala problem hai. Tumhare labels judge ki answer key se milaye jaate hain, jo neeche wale model se bani hai; wo zyadatar lines par sahi hai, sab par nahi. Test file ke tumhare saare labels mein se **kam se kam 85 percent** usse milen to tum paas ho.

Key banane wala model. Text mein 27 symbols hain: `a` se `z` aur space. Har line se pehle ek start mark lagao. Bhasha $\lambda$ ke liye $c(\lambda, a, b)$ ye hai ki $\lambda$ ki training lines mein symbol $b$ kitni baar $a$ ke theek baad aata hai (ya start mark ke baad, $a = \text{start}$), aur $c(\lambda, a) = \sum_b c(\lambda, a, b)$. Line $x_1 x_2 \ldots x_n$, jahan $x_0$ start mark hai, ko score milta hai

$$s(\lambda) = \log \frac{N_\lambda}{N} + \sum_{i=1}^{n} \log \frac{c(\lambda, x_{i-1}, x_i) + 1}{c(\lambda, x_{i-1}) + 27}$$

jahan $N_\lambda$ $\lambda$ ki training lines ki ginti hai aur $N$ saari training lines ki. Label wo bhasha hai jiska score sabse bada ho; bilkul barabari par sabse chhota label. Log natural hai; koi bhi base wahi labels deta hai.

**`label_lines(train_lines, train_labels, test_lines, n_lang)` likho.** Har test line ke liye 0 se `n_lang - 1` tak ek label return karo, kram se.
