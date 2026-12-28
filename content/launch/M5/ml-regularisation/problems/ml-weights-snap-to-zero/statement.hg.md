Ek school exam ke marks ko bas thode se kaaranon se samjhana chahta hai. Usne survey itna soch kar banaya ki columns aapas mein bilkul nahi takraate: $X$ ke kisi bhi do alag columns ke products ka sum 0 hai. Yaani columns **orthogonal** hain. Unki lambai alag ho sakti hai.

Weights $w$ aise hone chahiye ki ye cost sabse chhoti ho:

$$C(w) = \frac{1}{2} \|y - Xw\|^2 + \lambda \sum_{j=1}^{d} |w_j|$$

Yahan $X$ mein har student ki ek row aur har kaaran ka ek column hai, aur $y$ mein marks hain. $\|v\|^2$ matlab $v$ ke squares ka sum, aur $\lambda$ ek unit weight ka daam hai. Daam **size** $|w_j|$ par hai, uske square par nahi. Isi liye sabse achhe jawab ke kuch weights theek 0 hote hain.

**`snap_weights(X, y, lam)` likho.** `X` ki shape `(n, d)` hai, `y` ki shape `(n,)`, dono mein floats hain, aur `lam` 0 ya zyada hai. `X` ka koi column poora zero nahi hai. Sabse achha `w` return karo, shape `(d,)` ka array. Jo weight 0 hona chahiye wo 0 hi ho, koi chhota number nahi. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
