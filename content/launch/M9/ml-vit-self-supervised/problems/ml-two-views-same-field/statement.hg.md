Har sample ke do views ke beech contrastive loss nikaalo, aur uska gradient haath se.

`x` mein `n` shuffled rows hain, har view ki ek. `mate[i]` usi sample ke doosre view ki row hai (`mate[mate[i]] == i`, `mate[i] != i`). $z_i = x_i / \|x_i\|$ aur temperature `T` lekar:

$$\ell_i = -\log \frac{e^{z_i \cdot z_{\text{mate}(i)} / T}}{\sum_{j \ne i} e^{z_i \cdot z_j / T}}$$

Sum `i` ko chhodkar saari rows par hai (partner samet). Natural log. $L = \frac{1}{n} \sum_i \ell_i$.

**Gradient** $\partial L / \partial x$ `x` ke shape ka hai aur **raw** rows ke hisaab se hai, normalise se pehle. Ek row kai jagah aati hai: wo doosron ko dekhti hai aur doosre use.

**`pull_and_push(x, mate, T)` likho.** `x` float array `(n, D)`, `mate` integers `(n,)`. Loss aur gradient `(n, D)` return karo. Gradient haath se nikaalo; numerical differences bahut slow hain aur kaafi exact nahi. `T` 0.001 tak chhota ho sakta hai, to exponential dhyan se. Inputs ko mat badalna.
