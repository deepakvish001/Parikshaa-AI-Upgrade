Fixed leaves wale `M` boosting rounds ke baad bacha gap nikaalo, aur har leaf kitne rounds mein close hota hai.

Leaf ke har khet ki shuru mein ek jaisi galti, **gap** $g$ (asli minus guess; negative ho sakta hai) hai. Har round mein $n$ kheton wala leaf unke saare guesses mein same value jodta hai:

$$v = \text{rate} \cdot \frac{\text{sum of the present gaps of its farms}}{n + \lambda}$$

To leaf ka har gap $v$ se ghatta hai. $\lambda \ge 0$ kam kheton wale leaves ko rokta hai. Million million rounds ho sakte hain, isliye **haath se nikaalo ki kya bachta hai**.

**`gap_after(gap, rows, rate, lam, M, tol)` likho.** `gap` aur `rows` ka shape `(K,)`: har leaf ka shuru ka gap aur kheton ki ginti. `(K,)` shape ke **do arrays return karo**:

- `left`: theek `M` rounds ke baad har leaf ka gap, sign ke saath;
- `need`: sabse kam rounds (0 ya zyada) jiske baad leaf **closed** ho: gap ka size, bina sign ke, zyada se zyada `tol · (1 + 0.000000001)`. Chhota extra theek hit ko closed banata hai.

Ek round mein jaane wala gap ka hissa `0.00000000001` jitna chhota ho sakta hai. Tab `1 - part` digits kho deta hai. `np.log1p(z)` us nuksaan ke bina $\log(1 + z)$ deta hai. Inputs mat badalna.
