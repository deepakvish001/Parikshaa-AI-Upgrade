`P` machines (**sheds**) par training karo jahan har ek `N` weights ke sirf apne slice ke Adam notes rakhta hai.

Weights order me `P` slices me kate hain, aur shed `p` sirf slice `p` ke notes rakhta hai. `N` barabar na bate to pehle `N mod P` slices ek lambe hain. Slice khaali bhi ho sakta hai. Step $k = 1, 2, \ldots, K$ me har shed ke paas **saare** `N` weights ka apna gradient hai. Phir:

1. Shed `p` har shed ke gradient ka slice `p` ikattha karke `P` sheds par saada mean leta hai.
2. Sheds **poore** mean gradient ki length $G$ nikaalte hain. $G$, `clip` se badi ho to mean gradient $\text{clip} / G$ se guna hota hai.
3. Shed `p` apne slice ko scaled gradient $g$ se neeche wale Adam rule se update karta hai.
4. Har shed ko `w` ke saare naye slices milte hain.

Adam, notes $m$ aur $v$ 0 se shuru:

$$m = \beta_1 m + (1 - \beta_1) g, \quad v = \beta_2 v + (1 - \beta_2) g^2$$

$$w = w - \eta \cdot \frac{m / (1 - \beta_1^k)}{\sqrt{v / (1 - \beta_2^k)} + \epsilon}$$

Numbers seedhe shed se shed jaate hain, teesre se kabhi nahi. Ek step me shed `p` bhejta hai: har doosre shed ko apne gradient ka uska slice; har doosre shed ko step 2 ka **ek** number; aur har doosre shed ko `w` ka apna naya slice.

**`train_in_slices(w, grads, lr, b1, b2, eps, clip)` likho.** `w` ki shape `(N,)` aur `grads` ki `(K, P, N)` hai. `lr` $\eta$, `b1` $\beta_1$, `b2` $\beta_2$ aur `eps` $\epsilon$ hai. Chaar cheezein return karo: aakhri weights; scaling se pehle ki `K` lengths $G$; har shed ke liye wo kul kitne $m$ aur $v$ numbers rakhta hai; har shed ek step me kitne numbers bhejta hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
