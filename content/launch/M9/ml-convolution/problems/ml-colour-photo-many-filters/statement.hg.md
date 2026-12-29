Kai input channels aur filters wali convolution layer photos ke batch par banao.

Photos ka shape $(N, C, H, W)$ hai. $O$ filters hain; har ek $C$ kernels hai, to kernels $(O, C, k_h, k_w)$ hain, aur har filter ka ek bias $b_o$. Ek position par filter apne har kernel ko apne channel ke block se multiply karta hai, saare channels ke **saare** products jodta hai, aur apna bias **ek baar** jodta hai. Kernels palte nahi jaate. Har taraf zeros (`pad`) jodkar $P$ banao, stride $s$:

$$Y[n, o, r, c] = b_o + \sum_{m=0}^{C-1} \sum_{i=0}^{k_h - 1} \sum_{j=0}^{k_w - 1} K[o, m, i, j] \cdot P[n, m, r s + i, \; c s + j]$$

Output $(N, O, A, B)$ hai:

$$A = \left⌊\frac{H + 2 \cdot \text{pad} - k_h}{s} \right⌋ + 1, \quad B = \left⌊\frac{W + 2 \cdot \text{pad} - k_w}{s} \right⌋ + 1$$

**`filter_photos(photos, kernels, bias, stride, pad)` likho.** `photos` aur `kernels` 4-D float arrays hain, `bias` $O$ lambai ka 1-D. 4-D output return karo. Kernels hamesha fit hote hain. Inputs ko mat badalna.

Sabse bade case mein lagbhag 120 million products hain, to plain Python loops bahut slow hain.
