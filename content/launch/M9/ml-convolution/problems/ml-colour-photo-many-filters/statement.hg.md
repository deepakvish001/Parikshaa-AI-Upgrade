Ek photo shop photos ka dher network ki ek layer se guzaarti hai. Colour photo ek table nahi hoti, balki ek hi size ki kai tables, har **channel** ke liye ek: jaise red, green aur blue. Aage ki layer mein isse bahut zyada channels ho sakte hain.

Dher ek array hai jiska shape $(N, C, H, W)$ hai: photo, channel, row, column. Layer mein $O$ filters hain, aur har filter ek output table likhta hai. Ek filter ek kernel nahi, $C$ kernels hai, har input channel ke liye ek. Isliye kernels ka shape $(O, C, k_h, k_w)$ hai: filter, input channel, row, column. Har filter ka ek bias number $b_o$ bhi hai.

Ek position par filter apne $C$ kernels mein se har ek ko usi ke channel ke block se multiply karta hai, saare channels ke **saare** products jodta hai, aur phir apna bias **ek baar** jodta hai. Kernels ghumaye nahi jaate. Har photo ke chaaron taraf zeros jodne par (`pad` rows aur columns) $P$ milta hai, aur dono dishaon mein kadam `stride` $s$ ka hai:

$$Y[n, o, r, c] = b_o + \sum_{m=0}^{C-1} \sum_{i=0}^{k_h - 1} \sum_{j=0}^{k_w - 1} K[o, m, i, j] \cdot P[n, m, r s + i, \; c s + j]$$

Output ka shape $(N, O, A, B)$ hai, jahan

$$A = \left\lfloor \frac{H + 2 \cdot \text{pad} - k_h}{s} \right\rfloor + 1, \quad B = \left\lfloor \frac{W + 2 \cdot \text{pad} - k_w}{s} \right\rfloor + 1$$

**`filter_photos(photos, kernels, bias, stride, pad)` likho.** `photos` aur `kernels` 4-D float arrays hain, `bias` $O$ lambai ka 1-D float array hai, `stride` aur `pad` poore numbers hain. 4-D output return karo. Kernels hamesha aate hain. Inputs ko mat badalna.

Sabse bade case mein lagbhag 80 million products hain, isliye un sab par plain Python loops bahut dheeme hain. Function ke aas paas ka program cases padhta hai aur result print karta hai.
