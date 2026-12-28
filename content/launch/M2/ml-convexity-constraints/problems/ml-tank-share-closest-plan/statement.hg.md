Gaon ka ek tank `d` kheton ko paani deta hai. Din `i` par engineer ek plan `V[i]` likhti hai: har khet ko wo kitne litre dena chahegi. Sudhaar ke baad plan ke kuch numbers negative hain, aur plan ka jod tank ke paani ke barabar nahi hai.

Din `i` par tank mein theek `B[i]` litre paani hai. Asli hisse `W[i]` ko do niyam maanne hain:

- koi hissa negative nahi hai,
- din ke hisson ka jod theek `B[i]` hai.

Jitni bhi rows ye niyam maanti hain, unmein se hume plan ke sabse paas wali chahiye, yaani jiska ye jod sabse chhota ho:

$$\sum_{j} (W_{ij} - V_{ij})^2$$

Aisi row hamesha theek ek hoti hai.

**`share_tank(V, B)` likho.** `V` shape `(m, d)` ka float array hai aur `B` shape `(m,)` ka float array. Har din alag se hal hota hai. `W` return karo, shape `(m, d)` ka float array, jisme khet usi kram mein hon jaise `V` mein. Agar `B[i]` 0 hai, to poori row 0 hai. Inputs ko mat badalna.

Function ke aas paas ka program din padhta hai aur hisse print karta hai.
