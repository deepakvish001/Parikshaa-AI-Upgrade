Do teams ne ek pahaadi ke wahi `n` patthar apne apne map par rakhe. Har map par har patthar ke teen numbers hain. Par har team ne apna zero point, apni teen directions aur ek unit ki apni lambai chuni, aur dono ne chhoti galtiyon ke saath naapa. Patthar $i$ pehle map par $a_i$ hai aur doosre par $b_i$, aur $w_i > 0$ batata hai ki us patthar par kitna bharosa hai.

Hum pehle map ko doosre par le jaana chahte hain **ek scale** $s \ge 0$, **ek turn** $R$ aur **ek shift** $t$ se, jo is $E$ ko

$$E = \sum_i w_i \, \| s\, R\, a_i + t - b_i \|^2$$

jitna ho sake chhota karein. $R$ ek $3 \times 3$ matrix hai jo sirf ghumata hai: $R^\top R = I$ aur uska determinant $+1$ hai. **Mirror image allowed nahi hai**, chahe wo behtar baithe. Yahan vectors $a_i$, $b_i$ aur $t$ columns hain.

**`match_maps(a, b, w)` likho.** `a` aur `b` ka shape `(n, 3)` hai, har row ek patthar, aur `w` ka shape `(n,)` hai. `s`, `R`, `t` aur sabse achhe chunaav par **misfit** $\sqrt{E / \sum_i w_i}$ return karo.

Agar pehle map par saare patthar ek hi jagah hain, ya doosre map par saare ek hi jagah hain, to koi turn doosre se behtar nahi: tab $s = 0$, $R = I$ aur uske liye sabse achha $t$ return karo. Tests ke har doosre case mein sabse achha jawab ek hi hai.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
