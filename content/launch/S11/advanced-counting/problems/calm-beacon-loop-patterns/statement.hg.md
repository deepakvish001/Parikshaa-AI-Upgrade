Ek radio beacon raat bhar `n` symbols ka ek **loop** bhejta hai. Har symbol dot ya dash hai. Loop ka koi shuruaati sira nahi: do loops ek hi pattern hain agar ek ko ghuma kar doosra ban jaaye.

Station loop ko tabhi maanta hai jab dono niyam sahi hon:

- usme **dots aur dashes barabar** hon;
- wo **shaant** ho: paas-paas wale symbols ka koi bhi tukda lo, wo bhi jo end paar karke shuruaat me aa jaaye. Usme dots aur dashes ki ginti ka farak `h` se zyada nahi.

**Station ke maanne wale alag patterns gino, modulo `1000000007`.** Loop ko ulta padhna, ya dot aur dash adal-badal karna, alag pattern deta hai, jab tak sirf ghumane se wahi na ban jaaye.

Function `countPatterns(n, h)` likho (Python aur C me: `count_patterns`) jo ye ginti lautaye.
