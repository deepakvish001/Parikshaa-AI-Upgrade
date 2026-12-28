Ek bus depot jaanna chahta hai ki kaunsi bus waqt par lautegi (`1`) aur kaunsi late hogi (`-1`). Bus numbers ki ek row $x$ hai aur $y$ uska label hai. Rule mein weights $w$ hain aur koi bias nahi. Saari $n$ rows par uski cost hai

$$J(w) = \frac{\lambda}{2}\,\|w\|^2 + \frac{1}{n}\sum_{i=1}^{n} \max(0,\ 1 - y_i\,(w \cdot x_i))$$

Yahan $\lambda$ (argument `lam`) lambe weights par penalty hai aur $\|w\|$ yaani $w$ ki length.

Training $T$ steps karti hai. Step $t = 1, 2, \ldots, T$ sirf $k$ rows ka ek chhota batch dekhta hai. Shuru mein saare weights 0 hain. Har step isi kram mein ye karta hai:

1. Abhi ke weights se batch ki wo rows dhoondho jo **bahut paas** hain: unka margin $y_i\,(w \cdot x_i)$, $1 - 10^{-9}$ se kam hai. (Jo margin rounding tak 1 hai, wo bahut paas nahi hai.)
2. Weights ko sikodo aur un rows ka dhakka jodo. Step size $\eta_t = \frac{1}{\lambda t}$ hai:

$$w_{\text{new}} = (1 - \eta_t \lambda)\,w + \frac{\eta_t}{k} \sum_{\text{bahut paas}} y_i\,x_i$$

3. Sabse achhe weights kabhi $\frac{1}{\sqrt{\lambda}}$ se lambe nahi hote. Isliye agar $\|w\|$ isse bada ho, to $w$ ko ek aise number se guna karo ki uski length theek $\frac{1}{\sqrt{\lambda}}$ ho jaaye.

Ek row batch mein ek se zyada baar aa sakti hai. Tab wo har baar ginti hai. Sum ko hamesha $k$ se bhaag diya jaata hai, tab bhi jab sirf kuch rows bahut paas hon.

**`train_with_shrinking_steps(X, y, lam, batches)` likho.** `X` ka shape `(n, d)` hai aur `y` ka `(n,)`. `batches` integer array hai, shape `(T, k)`; uski pehli row mein step 1 ke row index hain, doosri mein step 2 ke, aur aise hi aage. Row index 0 se gine jaate hain. Aakhri `w` aur saari rows par uski cost $J(w)$ return karo. Inputs ko mat badalna.
