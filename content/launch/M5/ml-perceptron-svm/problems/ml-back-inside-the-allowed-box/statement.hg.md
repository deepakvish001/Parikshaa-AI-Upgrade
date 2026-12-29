Maange gaye amounts ko sabse paas wale legal amounts mein badlo: box, zero signed jod aur total ki limit ke saath.

Family $i$ **dene wali** ($y_i = 1$) ya **lene wali** ($y_i = -1$) hai aur $v_i$ quintal hilana chahti hai; wish uski limit $C_i$ se badi ya 0 se chhoti bhi ho sakti hai. Asli amounts $a_i$ ko ye maanna hoga:

- $0 \le a_i \le C_i$
- jitna diya utna liya: $\sum_{i=1}^{n} y_i\,a_i = 0$
- taraazu, dena aur lena milakar, sirf $B$ quintal sambhalta hai: $\sum_{i=1}^{n} a_i \le B$

Har family ke apne weight $c_i > 0$ ke saath total naraazgi sabse kam karo:

$$\frac{1}{2}\sum_{i=1}^{n} c_i\,(a_i - v_i)^2$$

**`settle(v, c, C, y, B)` likho.** Pehle chaar `n` lambai ke 1-D arrays hain, aur `B` ek number. **Best amounts ka array return karo.** Hamesha theek ek best jawab hota hai. Inputs mat badalna.

`n` 40000 ho sakta hai, isliye $n^2$ jaisa badhne wala kaam bahut slow hai. Sirf paas aane wala step-by-step tareeka har family ke liye `0.000001` ke andar aana chahiye.
