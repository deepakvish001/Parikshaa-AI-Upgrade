Coal mine ka ek lamba corridor paani se bhara hai. Ek robot usme coal ke samples jama karta hai. Kul `n` samples hain. Sample `i` second `t[i]` par, corridor ke metre `x[i]` aur depth `d[i]` par nikalta hai, aur uski keemat `v[i]` rupaye hai. Robot ko wo tabhi milta hai jab wo theek isi second par theek isi metre aur isi depth par ho. Uske baad sample kho jaata hai.

Robot aise chalta hai:

- Corridor me wo dono directions me chalta hai, zyada se zyada **1 metre per second**. Wo ruk bhi sakta hai. Har metre chalne ka kharcha `c` rupaye hai.
- Wo kisi bhi waqt kisi bhi badi depth tak neeche ja sakta hai. Isme na time lagta hai na paisa. Wo **kabhi** wapas upar nahi aa sakta.

Robot ko tum free me kisi bhi metre, depth aur second par utaar sakte ho. Jo sample wo le sakta hai, use lena zaroori nahi hai. Same `t`, `x` aur `d` wale samples sab ek saath liye ja sakte hain.

**Sabse badi possible kamaai batao: liye hue samples ki keemat minus chalne ka kharcha.**

Function `bestEarning(c, samples)` likho (Python aur C me: `best_earning`) jo ye number lautaye.
