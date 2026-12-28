Ek kheti ki app saste phone par patton ki photos dekh kar bimari ka naam batati hai. Aam layer wahan bahut dheemi hai, isliye app uska kaam do patle steps mein baant deti hai.

Photos ka shape $(N, C, H, W)$ hai: photo, channel, row, column. Pehle chaaron taraf zeros ki `pad` rows aur columns lagti hain; result ko $P$ kaho.

**Step 1: dekho.** Har channel ki **apni ek stencil** hai. `stencils` ka shape $(C, 1, k_h, k_w)$ hai. Channel $c$ ki stencil sirf channel $c$ dekhti hai, dono taraf ek baar mein `stride` $s$ jagah chalti hai, aur ghumayi nahi jaati. Har result phir 0 se 6 ki range mein kaata jaata hai:

$$D[n, c, i, j] = \min\left(6, \max\left(0, \sum_{a, b} \text{stencils}[c, 0, a, b] \cdot P[n, c, s i + a, s j + b]\right)\right)$$

**Step 2: milao.** Har jagah par $C$ numbers se $O$ naye numbers bante hain. `mix` ka shape $(O, C)$ hai, `bias` mein $O$ numbers hain, aur yahan kuch nahi kaata jaata:

$$Y[n, o, i, j] = \text{bias}[o] + \sum_{c} \text{mix}[o, c] \cdot D[n, c, i, j]$$

Output mein $A$ rows aur $B$ columns hain: $A$ paane ke liye $(H + 2 \cdot \text{pad} - k_h)/s$ ko neeche ke poore number tak lao aur 1 jodo, aur $B$ ke liye $(W + 2 \cdot \text{pad} - k_w)/s$ ko neeche ke poore number tak lao aur 1 jodo.

**Isse bachta kitna hai?** Aam layer ke kernels ka shape $(O, C, k_h, k_w)$ hota hai aur uska output isi shape ka hota hai. Weight aur number ke multiplications gino, padding ke zeros ke saath, bias aur kaatne ke bina. `share` do patle steps ki ginti ko aam layer ki ginti se divide karne par milta hai.

**`thin_layer(photos, stencils, mix, bias, stride, pad)` likho.** Output $Y$, shape $(N, O, A, B)$, aur `share` return karo. Stencils hamesha aati hain. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
