In drone photos par kisi ne label nahi lagaya. Isliye har photo ko do baar badla jaata hai, jaise ek baar crop karke aur ek baar gehra karke. Dono nateeje ek hi khet ke **views** hain. Model har view ko `D` numbers ki row banata hai aur ek niyam seekhta hai: ek khet ke dono views ek hi disha mein hon, aur baaki saare views kahin aur.

Table `x` mein `n` rows hain, har view ki ek. Rows shuffle ki hui hain. `mate[i]` usi khet ke doosre view ki row hai, isliye `mate[mate[i]] == i` aur `mate[i] != i`.

Har row ko unit length ka banao, $z_i = x_i / \|x_i\|$. Temperature `T` ke saath view `i` ka loss hai

$$\ell_i = -\log \frac{e^{z_i \cdot z_{\text{mate}(i)} / T}}{\sum_{j \ne i} e^{z_i \cdot z_j / T}}$$

Sum `i` khud ko chhodkar saari rows par hai; saathi usmein shaamil hai. Log natural log hai. Batch ka loss mean hai, $L = \frac{1}{n} \sum_i \ell_i$.

Training ke liye jaanna hota hai ki `x` ka koi number badle to `L` kitna badalta hai: yahi **gradient** $\partial L / \partial x$ hai, `x` ki hi shape ki table. Ye **raw** rows ke hisaab se liya jaata hai, unit length banne se pehle wali. Ek row loss mein kai jagah aati hai: wo doosron ko dekhti hai, aur doosre use dekhte hain.

**`pull_and_push(x, mate, T)` likho.** `x` shape `(n, D)` ka float array hai, `mate` shape `(n,)` ka integer array. Loss aur gradient, shape `(n, D)`, return karo. Gradient haath se nikalo; ek ek number ko zara sa badal kar dekhna bahut dheema hai aur utna sahi bhi nahi. `T` 0.001 tak chhota ho sakta hai, isliye exponential ke saath savdhaan raho. Inputs ko mat badalna.
