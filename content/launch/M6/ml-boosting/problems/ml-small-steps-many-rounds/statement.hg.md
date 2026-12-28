Ek paidawar model kheton ko tay groups mein rakhta hai, jinhe leaves kehte hain, aur apna guess rounds mein sudharta hai. Groups kabhi nahi badalte. Shuru mein ek leaf ka har khet same maatra se galat hai, yahi **gap** $g$ hai (sahi paidawar minus guess; negative bhi ho sakta hai).

Har round mein $n$ kheton wali leaf apne saare kheton ke guess mein ek hi value $v$ jodti hai:

$$v = \text{rate} \cdot \frac{\text{sum of the present gaps of its farms}}{n + \lambda}$$

Yaani upar leaf ke kheton ke abhi ke gaps ka sum hai, aur leaf ka har gap $v$ se kam ho jaata hai. Number $\lambda \ge 0$ kam kheton wali leaves ko rokta hai.

Rounds ek million million tak ho sakte hain, isliye unhe ek ek karke chalana mumkin nahi. **Haath se nikalo ki kitna bachta hai, phir `gap_after(gap, rows, rate, lam, M, tol)` likho.** `gap` aur `rows` ka shape `(K,)` hai: har leaf ka shuru ka gap aur uske kheton ki ginti. `(K,)` shape ke do arrays return karo:

- `left`: theek `M` rounds ke baad har leaf ka gap, sign ke saath;
- `need`: sabse kam rounds (0 ya zyada) jinke baad leaf **closed** hai. Leaf closed hai jab uske gap ka size, bina sign ke, zyada se zyada `tol · (1 + 0.000000001)` ho. Ye chhota sa extra isliye hai ki theek barabar hone par bhi leaf closed maani jaaye.

Ek round mein gap ka jo hissa jaata hai wo `0.00000000001` jitna chhota ho sakta hai. Tab `1 - part` digits kho deta hai. `np.log1p(z)` bina is nuksaan ke $\log(1 + z)$ deta hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
