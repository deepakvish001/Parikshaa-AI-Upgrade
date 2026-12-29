Flat point ke chaaron or ke box se bahar nikalne me gradient descent ke kitne steps lagte hain, nikaalo.

Point $w = 0$ ke paas function hai

$$f(w) = \frac{1}{2} \sum_{i} h_i w_i^2$$

jahan har curvature $h_i$ 0 se upar, 0 se neeche ya 0 ho sakti hai. `w0` se $w \leftarrow w - s \nabla f(w)$ repeat karo. Kisi ek bhi axis $i$ par $|w_i| \ge R$ hote hi walk **bahar** hai.

**`leaves_the_pass(h, w0, s, R)` likho.** `h` aur `w0` same lambai ke 1-D float arrays; `s` aur `R` floats.

**Do integers return karo:**

- `steps`: sabse kam steps jinke baad walk bahar ho; `w0` pehle se bahar ho to `0`, kabhi na nikle to `-1`;
- `axis`: theek utne steps baad $|R|$ tak pahunchne wala sabse chhota index (0 se), yaani $|w_i| \ge R$; kabhi na nikle to `-1`.

Steps $10^{14}$ se zyada ho sakte hain, ek ek karke chalna namumkin hai. Exact arithmetic jaisa socho: chhoti value kabhi 0 nahi banti. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
