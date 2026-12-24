Ek game app me `n` players ki queue hai. Player `i` ka badge code `code[i]` hai. Do players ka **clash score** unke codes ka bitwise XOR hai.

App positions `i < j` wale players ka duel tabhi shuru kar sakti hai jab wo queue me paas hon, `j - i ≤ d`, aur unka clash score **kam se kam** `k` ho.

**Positions ke kitne pairs duel shuru kar sakte hain, gino.**

Function `strongPairs(code, d, k)` likho (Python aur C me: `strong_pairs`).
