Har sawaal ke liye wo step sizes gino jinse ring par chalne wala post `x` par rukta hai.

- Ring me `n` posts hain, `0` se `n - 1`. Post `n - 1` ke baad post `0` aata hai.
- Wo post `0` se ek **stride** `s` ke saath shuru karta hai: har baar theek `s` posts aage chal kar rukta hai. Ye hamesha chalta hai.

**`1` se `L` tak kitne strides `s` se wo post `x` par kam se kam ek baar rukta hai?** Start bhi ek rukna gina jaata hai, aur `s` `n` se bada ho sakta hai.

`n` ek baar aur phir `q` sawaal `(x, L)` diye jaate hain. Function `countStrides(n, questions)` likho (Python aur C me: `count_strides`) jo har sawaal ka ek jawab lautaye.
