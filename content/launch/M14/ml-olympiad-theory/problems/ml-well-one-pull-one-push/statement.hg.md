Ek gaon seedhi sadak par kuan khod raha hai. Ghar `i` jagah `a[i]` par hai aur uska weight `w[i]` hai. `c` par ek mandir hai: kuan usse jitne metre door ho, har metre par cost `lam` se badalti hai. Kuan `lo` se `hi` ke beech hi ho sakta hai.

$$f(x) = \sum_i w_i (x - a_i)^2 + \text{lam} \cdot |x - c|, \quad \text{lo} \le x \le \text{hi}$$

`lam` positive ho sakta hai (mandir kuan paas chahta hai), zero, ya **negative** (mandir use door chahta hai). Ghar wahi rehte hain aur `q` alag offers `(c, lam, lo, hi)` pooche jaate hain.

**`best_spots(a, w, c, lam, lo, hi)` likho.** `a` aur `w` length `n` ke 1-D arrays hain; baaki chaar length `q` ke 1-D arrays hain. Length `q` ke do arrays return karo: interval ka ek spot `x` jahan cost sabse kam ho sakti hai, aur wo sabse kam cost. Kai spots barabar achhe hon to koi bhi chalega. Ek case ke saare weights 0 bhi ho sakte hain. Inputs ko mat badalna.
