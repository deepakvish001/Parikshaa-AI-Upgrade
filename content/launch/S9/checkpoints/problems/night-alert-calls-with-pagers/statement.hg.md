**Wo sabse chhota minute batao jab tak har staff member ko emergency pata ho sakti hai.**

- `n` members ek calling tree banate hain. Member `1` duty officer hai. Baaki har member `i` ka ek senior `p[i]` hai, `p[i] < i`. Kisi ke **juniors** wo hain jinka senior wo hai.
- Minute `0` par officer ko emergency pata chalti hai. Usi minute zyada se zyada `k` doosre members ko **pager message** bhi ja sakta hai, to unhe bhi minute `0` par pata hai.
- Jise pata hai wo apne juniors ko phone karta hai, **ek minute me ek**, kisi bhi kram me. Agar member ko minute `t` par pata hai, to pehla phone wala junior minute `t + 1` par jaanta hai, agla `t + 2` par, aur aise hi.
- Jise pehle se pata hai use phone karna zaroori nahi. Sab members ek saath phone kar sakte hain.

Function `alertTime(n, p, k)` likho (Python aur C me: `alert_time`).
