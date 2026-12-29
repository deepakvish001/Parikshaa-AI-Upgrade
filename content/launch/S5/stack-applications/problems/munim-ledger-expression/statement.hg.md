**`t` lines me se har ek ki arithmetic expression ki value modulo `1000000007`** (`10^9 + 7`) print karo, `0` se `1000000006` tak. Negative `v` `v mod 1000000007` ki tarah print hota hai: `-1`, `1000000006` banta hai.

- Sirf digits aur `+ - * ( )`, koi space nahi.
- Number me 1 se 9 digits, aage zero nahi (par `0` allowed).
- `*` pehle, phir `+` aur `-`; same level left se right: `10-4-3` `3` hai.
- `-` wahan **unary minus** hai jahan number shuru hona chahiye: bilkul shuru me, `(` ke baad, ya operator ke baad. Yaani `2*-3` `-6`, `5--3` `8`, `--7` `7`. Ye sirf agle number ya bracket par lagta hai: `-2+3` `1` hai.
- Unary `+` nahi, aur har bracket band hai.

Jaise `40*25-(3*25+10)` ka matlab hai 40 bori 25 ke bhaav se, minus 3 bori 25 ke bhaav aur 10 ka ek bill. `evaluate(s)` likho. Brackets hazaaron gehre ho sakte hain, isliye recursion nahi, stacks use karo.
