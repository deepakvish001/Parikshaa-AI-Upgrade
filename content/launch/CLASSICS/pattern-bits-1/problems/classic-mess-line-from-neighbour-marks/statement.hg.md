Raat ke khaane par mess me `n` students ek line me khade hain. Unke token `1` se `n` tak ke numbers hain, har number theek ek student ke paas, aur `n` **odd** hai.

Cook ne line likhi nahi. Har do padosiyon ke liye usne sirf ek nishaan likha: unke do tokens ka XOR. Yaani `marks[k]`, `line[k] XOR line[k + 1]` hai. XOR do numbers ko bit by bit milata hai: result ka bit tab `1` hota hai jab dono bits alag hon. Jaise, `5 XOR 3` `6` hai.

**Aage se peechhe tak line batao.** Nishaan hamesha kisi asli line se aate hain, aur in niyamon me aisi theek ek hi line hoti hai.

Function `restoreLine(n, marks)` likho (Python aur C me: `restore_line`) jo `n` tokens kram se lautaye. (C me wo array `line` bharta hai.)
