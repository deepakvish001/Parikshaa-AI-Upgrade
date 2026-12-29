Digit string ko aise numbers me kaato ki teesre se har number apne pehle do ka jod ho.

**`s` ko kam se kam 3 aise numbers me kaato. `YES` aur `+` se jude numbers print karo, ya aisa koi cut na ho to `NO`.**

- Number `0` se shuru nahi ho sakta jab tak wo sirf `0` na ho: `0` theek hai, `05` nahi.
- Har digit order me use hona chahiye.
- 60 digits me ek number 30 digits ka ho sakta hai, jo 64-bit integer me nahi aata. Unhe digit strings ki tarah jodo (Python ka `int`, Java ka `BigInteger` ya JavaScript ka `BigInt` bhi chalta hai).

Kai cuts chalein to wo print karo jiska **pehla number sabse chhota** (lambai me) ho; phir bhi tie ho to jiska **doosra number sabse chhota** ho. Ye do chun liye to baad ka har number tay hai.

Do functions likho:

- `findSplit(s)` (Python aur C me: `find_split`) pehle do numbers ki lambaiyan upar wale order me try kare, niyam todne wali chhode, aur pehla chalne wala cut lautaye.
- `follows(a, b, pos, ...)` recursive hai: `a` aur `b` aakhri do numbers hain, aur `s` ka bacha hissa `pos` se shuru hota hai. Wo `c = a + b` nikaale, check kare ki `s` aage theek `c` ke digits se chalta hai, aur `b`, `c` ke saath khud ko call kare. Base case: `pos` `s` ke end par pahunch jaaye.
