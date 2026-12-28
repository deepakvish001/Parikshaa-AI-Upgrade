Nashik ka ek juice counter mausam se apni extra bikri guess karta hai. `x[i]` batata hai ki din `i` aam din se kitne degree garam tha, `y[i]` ki aam din se kitne glass zyada bike. Dono negative ho sakte hain. Guess $w \cdot x$ hai. Dinon ke set $T$ aur ek **brake** $\lambda \ge 0$ ke liye, jo slope ko chhota rakhta hai, slope ye hai:

$$w(T, \lambda) = \frac{\sum_{i \in T} x_i y_i}{\lambda + \sum_{i \in T} x_i^2}$$

Agar neeche 0 ho, to slope `0` hai. Din $i$ ka **miss** $(y_i - w x_i)^2$ hai.

Din pehle se `k` piles mein bante hue hain: din `i` pile `fold[i]` mein hai. Brake list `brakes` mein se chunna hai, aur maalik ye bhi jaanna chahte hain ki poora tareeka kitna achha chalta hai. Agar ek pile brake chunne mein madad kare aur phir usi ko parkhe, to result zyada hi achha dikhta hai. Isliye ye dono karo:

**Honest tareeka.** Har pile $o$ ke liye, jo judge banegi:

1. Pile $o$ ko alag rakh do. Har brake $\lambda$ aur har doosri pile $v \ne o$ ke liye, un saare dinon se slope seekho jo na $o$ mein hain na $v$ mein, aur $v$ ke dinon ke miss jodo. Ise saari $v \ne o$ par jodo aur pile $o$ ke bahar ke dinon ki ginti se divide karo. Ye $\lambda$ ka inner error hai.
2. Neeche ke **choice rule** se ek brake chuno.
3. Is brake ke saath pile $o$ ke bahar ke **saare** dinon se slope seekho, aur $o$ ke dinon ke miss jodo.

Honest score step 3 ka saari piles par jod hai, `n` se divide karke.

**Easy tareeka.** Har brake aur har pile $v$ ke liye, $v$ ke bahar ke saare dinon se seekho aur $v$ ke dinon ke miss jodo. Saari piles ka jod `n` se divide karke brake ka easy error hai. Choice rule se ek brake chuno. Easy score uska easy error hai.

**Choice rule.** $E$ saare brakes mein sabse chhota error hai. Jin brakes ka error zyada se zyada $E + 0.000001$ hai, unme se **sabse bada brake** chuno.

**`honest_choice(x, y, fold, k, brakes)` likho.** Saare arrays 1-D integer arrays hain. Chaar cheezein return karo: piles `0` se `k - 1` ke chune hue brakes ka 1-D array, honest score, easy tareeke ka brake, aur easy score. Inputs ko mat badalna. Ek case mein 40,000 din, 50 piles aur 100 brakes ho sakte hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
