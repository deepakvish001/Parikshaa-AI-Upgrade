Koi bhi network, chahe kitna ajeeb ho, chhote steps ki ek list hai. Hum unhe ek **tape** par usi kram mein likhte hain jisme wo chalte hain. Har step ek naya 1-D array banata hai aur **pehle** ke steps ke results use kar sakta hai. Steps ki ginti 0 se shuru hoti hai.

- `("given", a)`: result khud array `a` hai.
- `("add", i, j)`, `("sub", i, j)`, `("mul", i, j)`: step `i` ka result plus, minus ya times step `j` ka result, entry by entry. `i` aur `j` ek hi step ho sakte hain.
- `("relu", i)`: har entry $v$ ke liye $\max(0, v)$; theek 0 par iska slope 0 hai.
- `("tanh", i)`: har entry ke liye $\tanh(v)$; iska slope $1 - \tanh(v)^2$ hai.
- `("scale", i, c)`: har entry times fixed number `c`.
- `("sum", i)`: ek entry wala array, sab entries ka sum.

`add`, `sub` aur `mul` mein dono arrays ki length barabar hoti hai, ya unmein se ek ki length 1 hoti hai. Tab length 1 wala **phailta** hai: uska akela number doosre array ki har entry ke saath use hota hai.

Ek result baad ke kai steps use kar sakte hain, ek step, ya koi nahi. Aakhri step ki length hamesha 1 hai; uska number output $L$ hai.

**`tape_gradients(steps)` likho.** `steps` upar jaise tuples ki list hai. $L$ return karo aur ek list, jisme har `given` step ke liye ek array ho, tape ke kram mein: uski entries ke hisaab se $L$ ka gradient, `a` jitni hi length ka. Jis entry par $L$ nirbhar nahi, uska gradient 0 hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
