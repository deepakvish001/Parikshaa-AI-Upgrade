Ghar par ek patient har subah `d` readings bhejta hai: pulse, neend, sugar wagairah. 95 ki pulse kam neend ke baad normal ho sakti hai aur lambi neend ke baad ajeeb, isliye readings ko **saath mein** dekhna padta hai.

Purani subahon se clinic ko readings ka mean $\mu$ (`d` numbers) aur unki covariance matrix $\Sigma$ (`d` by `d`) pata hai: $\Sigma_{ab}$ readings $a$ aur $b$ ka covariance hai, aur $\Sigma_{aa}$ reading $a$ ka variance. Clinic `d` dishaon wali bell curve use karta hai. Subah $x$ par density hai

$$p(x) = \frac{1}{\sqrt{(2\pi)^d \, |\Sigma|}} \exp\left(-\frac{1}{2} (x - \mu)^\top \Sigma^{-1} (x - \mu)\right)$$

Yahan $|\Sigma|$ matrix $\Sigma$ ka determinant hai, $\Sigma^{-1}$ uska inverse, aur $\top$ column $x - \mu$ ko row bana deta hai. Subah ka **score** $\log p(x)$ hai, natural log ke saath. Score jitna kam, subah utni ajeeb.

**`log_scores(X, mean, cov)` likho.** `X` 2-D float array hai jismein `n` rows hain, ek row ek subah, aur `d` columns; `mean` ka shape `(d,)` hai aur `cov` ka shape `(d, d)`. `n` scores ka 1-D array return karo. Inputs ko mat badalna.

Readings bahut hon to $p(x)$ aur $|\Sigma|$ itne chhote ya itne bade ho sakte hain ki float mein aayein hi nahi. Score khud hamesha ek aam number hota hai, aur wo sahi aana chahiye.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
