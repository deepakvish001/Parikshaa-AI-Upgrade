`P` sheds ek hi model ko train karte hain jisme `N` weights hain. Adam ko har weight ke liye do extra notes chahiye, aur unhe har shed mein pura rakhna barbaadi hai. Isliye weights ko kram se `P` slices mein kaata jaata hai, aur shed `p` sirf slice `p` ke notes rakhta hai. `N` barabar na bante to pehli `N mod P` slices ek zyada lambi hoti hain. Slice khaali bhi ho sakti hai.

Step $k = 1, 2, \ldots, K$ mein har shed ke paas **saare** `N` weights ka apna gradient hai. Phir:

1. Shed `p` har shed ke gradient ki slice `p` jama karta hai aur `P` sheds ka seedha mean leta hai.
2. Sheds **poore** mean gradient ki length $G$ nikaalte hain. $G$ agar `clip` se bada hai, to mean gradient ko $\text{clip} / G$ se guna kiya jaata hai.
3. Shed `p` scaled gradient $g$ se apni slice update karta hai, neeche wale rule se.
4. Har shed ko `w` ki saari nayi slices milti hain.

Step 3 ka rule Adam hai; notes $m$ aur $v$ 0 se shuru hote hain:

$$m = \beta_1 m + (1 - \beta_1) g, \quad v = \beta_2 v + (1 - \beta_2) g^2$$

$$w = w - \eta \cdot \frac{m / (1 - \beta_1^k)}{\sqrt{v / (1 - \beta_2^k)} + \epsilon}$$

Numbers seedhe shed se shed jaate hain, kabhi teesre ke raaste nahi. Ek step mein shed `p` bhejta hai: har doosre shed ko, apne gradient ki us shed wali slice; har doosre shed ko, step 2 ke liye **ek** number; aur har doosre shed ko, `w` ki apni nayi slice.

**`train_in_slices(w, grads, lr, b1, b2, eps, clip)` likho.** `w` ka shape `(N,)` hai aur `grads` ka shape `(K, P, N)`. Yahan `lr` $\eta$ hai, `b1` $\beta_1$, `b2` $\beta_2$ aur `eps` $\epsilon$. Chaar cheezein return karo: aakhri weights; scaling se pehle ki `K` lengths $G$; har shed ke liye, wo $m$ aur $v$ ke kul kitne numbers rakhta hai; har shed ke liye, wo ek step mein kitne numbers bhejta hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
