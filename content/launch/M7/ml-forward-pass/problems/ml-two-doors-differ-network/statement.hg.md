Haath se aise weights chuno ki step neurons ka do-layer network har door pair ke liye bataye: **kya ek khula aur doosra band hai?** (`1` haan, `0` nahi).

Door sensor khula ho to `1`, band to `0`. **Step neuron** `1` deta hai jab uska sum $z$ kam se kam 0 ho, warna `0`.

$$H = \text{step}(X W_1 + b_1), \qquad Y = \text{step}(H W_2 + b_2)$$

`X` `(n, k)`, har sensor ka column; `H` `h` hidden neurons; `Y` `(n, m)`, har pair ka column.

**`differ_network(k, pairs)` likho** jo `W1, b1, W2, b2` return kare. `pairs` sensor numbers (0 se) ke `m` pairs `(p, q)` hain. Shapes `(k, h)`, `(h,)`, `(h, m)` aur `(m,)` hone chahiye, `h` tum chuno par zyada se zyada `2 * m`. Pair mein ek hi sensor do baar ho sakta hai; tab jawab hamesha `0`.

Network har sensor row par sahi hona chahiye. Sahi jawab dene wale koi bhi weights manzoor hain.
