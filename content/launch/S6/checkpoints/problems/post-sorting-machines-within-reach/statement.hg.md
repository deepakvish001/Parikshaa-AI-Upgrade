**Sabse kam kitni nayi sorting machines chahiye, batao.**

- `n` offices tree ki tarah jude hain. Office `1` head office hai. Baaki har office `i` se ek sadak office `up[i]` tak jaati hai, jahan `up[i] < i`.
- Kuch offices **busy** hain. Kuch offices me machine **pehle se** hai.
- Har busy office ko zyada se zyada `r` sadak door ek machine chahiye. Usi office ki machine 0 sadak door hai.
- Nayi machine kisi bhi office me lag sakti hai, busy ho ya na ho.

`newMachines(n, r, up, busy, has)` likho (Python aur C me: `new_machines`). `busy` aur `has` `0` aur `1` ki strings hain; character `i` (1 se ginte hue) office `i` ke baare me hai.
