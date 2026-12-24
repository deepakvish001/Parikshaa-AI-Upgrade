Dose ke counter par `n` orders ek tay line me wait kar rahe hain. Order `i` ko tawe par `t[i]` minute chahiye.

Cook unhe **batches** me banata hai. Batch line me **paas-paas khade orders** ka group hai, jisme **zyada se zyada `k` orders** hote hain. Batch ke saare orders tawe par ek saath jaate hain, isliye batch utna time leta hai jitna uska **sabse dheema** order. Har batch se pehle wo `c` minute tawa saaf aur garam karne me bhi lagata hai. Batch ek ke baad ek bante hain aur line ka kram badal nahi sakta.

**Saare orders banane ka sabse kam total minute batao.**

Function `leastMinutes(t, k, c)` likho (Python aur C me: `least_minutes`) jo ye total lautaye.
