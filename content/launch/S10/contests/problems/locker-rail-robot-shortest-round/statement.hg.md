Ek pickup robot seedhi rail ke point `s` par apne dock par khada hai. Rail par `n` lockers hain. Locker `i` point `x[i]` par hai, aur aaj usme parcel hone ki probability `p[i]` percent hai, baaki lockers se independent.

Run shuru hote hi robot ko pata chal jaata hai ki kin lockers me parcel hai. Phir wo un sab tak jaata hai, **kam se kam chal kar**. Wo dock se shuru karta hai aur aakhri parcel jahan le, wahin ruk sakta hai: use wapas nahi aana. Point `a` se point `b` tak jaane me `|a - b|` lagta hai.

**Robot ke walk ki expected length nikaalo**, modulo `998244353`.

Expected value ko fraction `P / Q` likh sakte hain. `P · Q^(-1)` modulo `998244353` print karo, jahan `Q^(-1)` `Q` ka modular inverse hai.

Function `expectedWalk(n, s, x, p)` likho (Python aur C me: `expected_walk`) jo ye number lautaye.
