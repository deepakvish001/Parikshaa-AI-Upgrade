Ek power station mein do machines ek saath hum karti hain. Do sensors wala ek recorder `n` readings rakhta hai, har reading ek row. Dono sensors dono machines ko sunte hain, isliye dono columns mein awaaz mili hui hai. Is milawat ko do stages mein kholna hai.

**Stage 1: cloud ko gol banao.** `X` ke har column se uska mean ghatao, ye $X_c$ hai, aur maan lo

$$C = \frac{X_c^\top X_c}{n - 1}$$

Wo **symmetric** matrix $M$ dhoondho jiske eigenvalues positive hon aur jisme $M C M = I$ ho, yaani identity matrix. Tab $Z = X_c M$ ke columns ka variance 1 aur covariance 0 hota hai.

**Stage 2: ise ghumao.** $k = 0, 1, \dots, m-1$ ke liye angle $\theta = 90 k / m$ degrees lo. $Z$ ke columns $z_1, z_2$ se

$$a = \cos\theta \cdot z_1 + \sin\theta \cdot z_2$$

$$b = -\sin\theta \cdot z_1 + \cos\theta \cdot z_2$$

Mili hui awaaz ek akeli machine se zyada bell curve jaisi dikhti hai. Column $y$ bell curve se kitna door hai, ye aise naapte hain:

$$g(y) = \frac{\text{mean}(y^4)}{\text{mean}(y^2)^2} - 3$$

Bell curve ke liye ye 0 hai, aur ye positive ya negative ho sakta hai. Kisi angle ka score $|g(a)| + |g(b)|$ hai.

**`separate_hums(X, m)` likho.** `X` ka shape `(n, 2)` hai. `Z`, sabse bade score wala angle degrees mein, aur wo sabse bada score return karo. Agar kai angles ka score sabse bade score se `0.000000001` ke andar ho, to unmein se **sabse chhota** angle return karo. `X` ko mat badalna.
