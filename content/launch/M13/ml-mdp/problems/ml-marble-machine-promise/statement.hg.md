Mele ki ek kanche wali machine kabhi khatam nahi hoti: kancha `S` khoontiyon mein se ek par baitha hai, khiladi `A` levers mein se ek kheenchta hai, use `R[s, a]` points milte hain (ye negative bhi ho sakte hain) aur kancha `P[s, a, s2]` chance se khoonti `s2` par koodta hai. Ek khinchav baad ke points `gamma` guna hi gine jaate hain. Khoonti ka **asli score** wo sabse achha total hai jiski ummeed perfect khiladi wahan se kar sakta hai:

$$V(s) = \max_a \Big( R(s, a) + \gamma \sum_{s_2} P(s, a, s_2)\, V(s_2) \Big)$$

yahan $\gamma$ `gamma` hai. Editor ka function zero se shuru karta hai aur saari khoontiyon par sweep karta rehta hai jab tak scores tik na jaayein. Uska vaada hona chahiye ki **jo bhi score wo return kare, asli score se zyada se zyada `close` door ho**. Wo har khoonti ka sabse achha lever bhi return karta hai.

**Wo ye vaada todta hai.** Khiladi batate hain:

- Chhote `gamma` par scores sahi lagte hain. `gamma` 1 ke paas ho to wo `close` se kahin zyada galat hote hain, aur hamesha ek hi taraf.
- Jis machine mein har khinchav points ghatata hai, wahan chhote `gamma` par bhi scores galat hain.

**Galti dhoondho aur `settle_scores(P, R, gamma, close)` ko theek karo.** `P` ka shape `(S, A, S)` hai aur `R` ka `(S, A)`. Scores aur sabse achhe levers return karo. Jin levers ka total sabse achhe se 0.001 ke andar ho, unmein se sabse chhote number wala return karo. Inputs ko mat badalna.

Function ke aas paas ka program use `close = 0.0000001` ke saath bulata hai aur result print karta hai.
