Ek food delivery app me `n` reward cards ek line me rakhe hain. Card `i` ke paas `w_i` tickets hain, aur zyada tickets wala card zyada baar nikalta hai. Order ke baad sirf cards `l` se `r` (app ka ek tab) jeete ja sakte hain.

App ko ek random number `d` milta hai aur wo use ticket banata hai: `t = d % S`, jahan `S` cards `l..r` ke tickets ka total hai. Tickets `0` se gine jaate hain. Pehle `w_l` tickets card `l` ke hain, agle `w_(l+1)` tickets card `l+1` ke, aur aise hi aage.

**Har order ke liye wo card batao jiske paas ticket `t` hai.** Agar tab me ek bhi ticket nahi hai, to jawab `-1` hai.

Function `pickCards(weights, orders)` likho (Python aur C me: `pick_cards`) jo har order ke liye ek card number lautaye.
