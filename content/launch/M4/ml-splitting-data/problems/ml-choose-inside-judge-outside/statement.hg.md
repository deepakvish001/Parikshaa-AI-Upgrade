Cross-validation se ridge penalty chuno, aur tareeke ko imaandaar (nested) aur aasaan, dono tarah se score karo.

`x[i]` aur `y[i]` poore numbers hain, negative bhi ho sakte hain. Guess $w \cdot x$ hai. Dinon ke set $T$ aur penalty (**brake**) $\lambda \ge 0$ ke liye:

$$w(T, \lambda) = \frac{\sum_{i \in T} x_i y_i}{\lambda + \sum_{i \in T} x_i^2}$$

Neeche wala 0 ho to slope `0` hai. Din $i$ ki **miss** $(y_i - w x_i)^2$ hai. Din `i` pile `fold[i]` mein hai, `k` piles mein se.

**Imaandaar tareeka.** Har pile $o$, jo judge hai:

1. Pile $o$ alag rakho. Har brake $\lambda$ aur har doosri pile $v \ne o$ ke liye, un saare dinon se slope seekho jo na $o$ mein hain na $v$ mein, aur $v$ ke dinon ki misses jodo. Saare $v \ne o$ par jod karo aur pile $o$ ke bahar ke dinon ki ginti se bhaag do. Ye $\lambda$ ka inner error hai.
2. **Choice rule** se brake chuno.
3. Us brake se pile $o$ ke bahar ke **saare** dinon se slope seekho, aur $o$ ke dinon ki misses jodo.

Imaandaar score step 3 ka saari piles par jod hai, bhaag `n`.

**Aasaan tareeka.** Har brake aur har pile $v$ ke liye $v$ ke bahar ke saare dinon se seekho aur $v$ ke dinon ki misses jodo. Saari piles ka jod bhaag `n` us brake ka easy error hai. Choice rule se ek brake chuno. Easy score uska easy error hai.

**Choice rule.** $E$ brakes mein sabse chhota error hai. Jin brakes ka error zyada se zyada $E + 0.000001$ hai unme **sabse bada brake** chuno.

**`honest_choice(x, y, fold, k, brakes)` likho.** Saare arrays 1-D integer arrays hain. **Chaar cheezein return karo:** piles `0` se `k - 1` ke chune brakes ka 1-D array, imaandaar score, aasaan tareeke ka brake, aur easy score. Inputs mat badalna. Ek case mein 40,000 din, 50 piles aur 100 brakes ho sakte hain.
