Ek office ko bahut se kheton ki kuch readings pata hain: rain, mitti, nahar se doori wagairah, har ek 0 se 100 tak. Kuch readings gayab hain (`nan`). **Training kheton** ki is season ki yield bhi pata hai. Baaki kheton ke liye use prediction chahiye.

**`predict_yield(X, y, X_new)` likho.** `X` ka shape `(n, p)` hai, `y` ki length `n`, `X_new` ka shape `(m, p)`; dono tables mein `nan` ho sakta hai. `m` predicted yields return karo. Kaise karna hai, ye tumhari marzi hai.

Kheton ke baare mein itna pata hai:

- Har district mein asli yield haan/nahi wale kuch pakke sawaalon se tay hoti hai, jaise "kya ye reading us line se upar hai?". Jawab **mil kar** yield tay karte hain: agla kaunsa sawaal matter karega, ye pichhle jawab par hai. Har reading matter nahi karti.
- Gayab reading koi ittefaq nahi: chhupe hue rule mein us reading ke bina wale saare khet do mein se ek hi side ki tarah chalte hain.
- Ek season ka `y` asli yield plus mausam ki kismat hai, karib 6 upar ya neeche (normal, standard deviation 6). Isliye jo prediction akele kheton ki nakal karti hai, wo unki kismat ki bhi nakal karti hai.
- District `0` practice ke liye hai: sirf 8 se 40 training khet, aur `y` mein koi kismat nahi. Baaki saare districts mein 600 ya zyada training khet hain.

**Kab accept hoga?** Judge ko naye kheton ki **asli** yield $r_i$ pata hai, bina kismat ke. Har case mein mean absolute error is had tak pahunchna chahiye:

$$\frac{1}{m} \sum_{i=1}^{m} |\hat{y}_i - r_i| \le 2.8$$

Saare kheton ke liye ek hi value ko karib 12 milta hai, ek akele sawaal ko karib 6.5, aur jo tree tab tak chale jab tak har training khet akela na ho, use karib 5. Dhyan se bana solution 1 ke aas paas rehta hai. Bina fixed seed ke random numbers mat lo.
