Kota ki judge Farida Merchant ek chhote network se dancer ke measurements ko prizes ke shares mein badalti hain. Editor mein rakha program yahi karne ke liye hai, par wo kharab hai.

`X` ka shape `(n, d)` hai, har dancer ki ek row. Hidden layer mein `W1` ka shape `(d, h)` hai aur `b1` ka `(h,)`. Output layer mein `W2` ka shape `(h, c)` hai aur `b2` ka `(c,)`. Niyam ye hai

$$A = \text{ReLU}(X W_1 + b_1), \quad Z = A W_2 + b_2$$

**ReLU** positive number ko waisa hi rakhta hai aur negative ko 0 bana deta hai. Yahan $A$ hidden values ki table hai aur $Z$ prize scores ki table. Dancer $i$ ke liye prize $k$ ka share hai

$$P_{ik} = \frac{\exp(Z_{ik})}{\sum_{j} \exp(Z_{ij})}$$

jahan $j$ saare `c` prizes par chalta hai.

Logon ko ye dikhta hai: ek dancer aur ek hidden unit ho to jawab sahi hain. Doosre sizes par program kabhi error dekar ruk jaata hai. Kabhi bina error ke numbers print karta hai, par wo galat hote hain.

**`dance_shares(X, W1, b1, W2, b2)` ko theek karo** taaki wo har size ke liye `(n, c)` shape ki table $P$ return kare. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
