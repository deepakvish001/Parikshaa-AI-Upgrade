Ek dukaan apna galla apne type mein rakhti hai: `struct Money { long long paise; };`. Sale se galle mein paisa aata hai, return se paisa jaata hai. Jab dukaandaar apni jeb se deta hai to galla zero se neeche bhi ja sakta hai.

**`Money` ke liye `operator+` aur `operator-` likho.** Dono do `const Money&` lete hain aur ek naya `Money` return karte hain: `a + b` mein dono ke paise hote hain, `a - b` mein `a` ke paise minus `b` ke paise.

Unke aas paas ka program likha hua hai. Wo galla zero se shuru karta hai, har entry ke liye `till + m` ya `till - m` use karta hai, aur har entry ke baad galla print karta hai.
