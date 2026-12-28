Diwali ki raat ek drone diyon se bhare maidan ki photo leta hai. Ek chhota network photo ko `k` by `k` pixels ki chaukor window se dekhta hai aur har window ki sirf **sabse badi** value rakhta hai. Window upar baayein kone se shuru hoti hai aur ek baar mein `s` pixels chalti hai, neeche aur daayein. Wo photo se bahar kabhi nahi jaati, isliye aakhri rows ya columns chhoot sakte hain.

Photo `x` ka shape `(C, H, W)` hai: channels, rows, columns. Har channel alag se dekha jaata hai. Result `out` ka shape `(C, Ho, Wo)` hai, jahan

$$Ho = \lfloor (H - k) / s \rfloor + 1, \qquad Wo = \lfloor (W - k) / s \rfloor + 1$$

Aage ki layers `g` wapas bhejti hain, jiska shape `out` jaisa hai: $g = \partial L / \partial out$, yaani har rakhi hui value ke saath loss $L$ kitni tezi se badalta hai. Window apna `g` ka poora number usi **ek** pixel ko deti hai jise usne rakha. Agar window ke kai pixels ki value sabse badi ho, to usne **row order mein pehla** rakha: sabse chhoti row, phir sabse chhota column. Jis pixel ko kai windows ne rakha, use un sabke numbers ka **sum** milta hai. Baaki sab pixels ko 0 milta hai.

**`blame_brightest(x, g, k, s)` likho.** `x` aur `g` float arrays hain. `out` aur `dx` return karo, jahan `dx` ka shape `x` jaisa hai aur usme har pixel ka hissa hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
