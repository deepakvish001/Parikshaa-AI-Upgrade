Label kiye hue lines se har line par uski bhasha ka label lagao. Saari bhashayein Roman letters me likhi hain.

Ye *reach the bar* problem hai. Tumhare labels judge ki answer key se compare hote hain, jo neeche wale model se aati hai; wo zyadatar lines par sahi hai, sab par nahi. Test file ke saare labels me se **kam se kam 85 percent** usse milein to pass.

Key banane wala model. Text me 27 symbols hain: `a` se `z` aur space. Har line se pehle start mark lagao. Bhasha $\lambda$ ke liye $c(\lambda, a, b)$ $\lambda$ ki training lines me symbol $b$ kitni baar $a$ (ya start mark, $a = \text{start}$) ke theek baad aaya, aur $c(\lambda, a) = \sum_b c(\lambda, a, b)$. Start mark $x_0$ wali line $x_1 x_2 \ldots x_n$ ka score hai

$$s(\lambda) = \log \frac{N_\lambda}{N} + \sum_{i=1}^{n} \log \frac{c(\lambda, x_{i-1}, x_i) + 1}{c(\lambda, x_{i-1}) + 27}$$

jahan $N_\lambda$ $\lambda$ ki training lines ki ginti aur $N$ saari training lines ki. Label sabse bade score wali bhasha hai; exact tie par sabse chhota label. Logarithm natural hai; koi bhi base same labels deta hai.

**`label_lines(train_lines, train_labels, test_lines, n_lang)` likho.** Har test line ke liye 0 se `n_lang - 1` tak ek label, order me, return karo.
