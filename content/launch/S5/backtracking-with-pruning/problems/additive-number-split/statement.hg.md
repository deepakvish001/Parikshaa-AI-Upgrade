Jabalpur ke hostel mess me Pinky didi ek ajeeb ledger rakhti hain. Har din wo ek number likhti hain, aur teesre din se number hamesha **apne pehle ke do numbers ka sum** hota hai. Ek din panna geela ho gaya, aur sirf digits bache: saare numbers ab ek string `s` ki tarah saath-saath chalte hain, bina gaps ke.

Numbers wapas laane me unki madad karo. **`s` ko kam se kam 3 numbers me kaato taaki teesre se har number apne pehle ke do ka sum ho. `YES` aur `+` se jude numbers print karo, ya `NO` agar aisa koi cut nahi hai.**

- Koi number `0` se shuru nahi ho sakta jab tak wo sirf `0` na ho. To `0` theek hai, `05` nahi.
- Har digit use hona chahiye, kram me.
- Numbers lambe ho sakte hain: 60 digits me ek number 30 digits ka ho sakta hai, jo 64-bit integer ki pahunch se bahut zyada hai. Unhe digits ki strings ki tarah jodo (Python ka `int`, Java ka `BigInteger` ya JavaScript ka `BigInt` bhi chalta hai).

Agar kai cuts kaam karein, to wo print karo jiska **pehla number sabse chhota (lambai me)** ho; agar phir bhi barabari ho, to wo jiska **doosra number sabse chhota** ho. Pehle do numbers chun lene ke baad har agla number tay hai (wo unka sum hona chahiye), to isse theek ek cut chuna jaata hai.

Ise do hisson me likho:

- `findSplit(s)` (Python aur C me: `find_split`) pehle do numbers ki lambaiyan upar wale kram me try karta hai, rules todne wali chhodta hai, aur pehla kaam karne wala cut lautata hai.
- `follows(a, b, pos, ...)` recursive hai: `a` aur `b` aakhri do numbers hain, aur `s` ka baaki hissa `pos` se shuru hota hai. Ye `c = a + b` nikaalta hai, check karta hai ki `s` theek `c` ke digits se aage badhti hai, aur `b`, `c` ke saath khud ko bulata hai. Iska base case hai `pos` ka `s` ke ant tak pahunchna.
