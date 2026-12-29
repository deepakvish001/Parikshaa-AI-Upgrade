**Har do padosiyon ke XOR se `1` se `n` tak numbers ki line ka order dhoondho.** Har number theek ek baar aata hai, aur `n` **odd** hai.

`marks[k]`, `line[k] XOR line[k + 1]` hai. XOR do numbers ko bit by bit milata hai: result ka bit tab `1` hota hai jab dono bits alag hon. Jaise, `5 XOR 3` `6` hai. Nishaan hamesha kisi asli line se aate hain, aur aisi theek ek hi line hoti hai.

Function `restoreLine(n, marks)` likho (Python aur C me: `restore_line`) jo `n` numbers kram se lautaye. (C me wo array `line` bharta hai.)
