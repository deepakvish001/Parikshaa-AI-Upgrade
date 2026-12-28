Harpreet ke office mein `k` darwaze hain. Har darwaze par ek sensor hai jo khula hone par `1` aur band hone par `0` deta hai. Uske paas darwazon ke `m` pairs hain, aur har pair ke liye wo jaanna chahti hai: **kya ek khula hai aur doosra band?** Jawab haan ke liye `1` aur na ke liye `0` hai.

Jawab step neurons ki do layers wale network se aane chahiye. **Step neuron** `1` deta hai jab uska sum $z$ kam se kam 0 ho, aur `0` jab wo 0 se neeche ho. Network starter mein pehle se bana hai:

$$H = \text{step}(X W_1 + b_1), \qquad Y = \text{step}(H W_2 + b_2)$$

- `X` ka shape `(n, k)` hai: har pal ki ek row, har sensor ka ek column.
- `H` mein pehli layer ke `h` neurons ke outputs hain. Ise hidden layer kehte hain, kyunki bahar se ise koi nahi dekhta.
- `Y` ka shape `(n, m)` hai: har pair ka ek column.

**`differ_network(k, pairs)` likho** jo weights haath se chune aur `W1, b1, W2, b2` return kare. `pairs` mein sensor numbers ke `m` pairs `(p, q)` hain, 0 se gine hue. Shapes `(k, h)`, `(h,)`, `(h, m)` aur `(m,)` hone chahiye, jahan `h` tum chunte ho, par wo zyada se zyada `2 * m` hai. Ek pair mein wahi sensor do baar aa sakta hai; darwaza khud se kabhi alag nahi hota, isliye uska jawab hamesha `0` hai.

Tumhara network sensors ki har row ke liye sahi hona chahiye. Jo bhi weights sahi jawab dein, sab chalenge. Function ke aas paas ka program rows par network chalata hai aur `Y` print karta hai.
