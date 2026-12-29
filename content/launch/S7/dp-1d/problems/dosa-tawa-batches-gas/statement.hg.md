`n` orders ko batches me banao, total minute sabse kam ho.

- Orders tay line me hain. Order `i` ko tawe par `t[i]` minute chahiye.
- **Batch** **paas-paas khade orders** ka group hai, **zyada se zyada `k` orders**.
- Batch utna time leta hai jitna uska **sabse dheema** order.
- Har batch se pehle `c` minute safai aur garam karne me.
- Batches ek ke baad ek bante hain, line ka kram nahi badalta.

**Sabse kam total minute lautao.**

Function `leastMinutes(t, k, c)` likho (Python aur C me: `least_minutes`) jo ye total lautaye.
