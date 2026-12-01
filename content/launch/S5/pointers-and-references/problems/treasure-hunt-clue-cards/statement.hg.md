School fest me Riya treasure hunt chalati hai. Uske paas `n` clue cards hain, `1` se `n` tak numbered. Card `i` par points ka ek number `val[i]` likha hai, aur agle padhne wale card ka number `nxt[i]`. Agar `nxt[i]` `0` hai, to koi agla card nahi: hunt wahin khatam.

Ek team card `s` se shuru karti hai. Wo card `s` padhti hai, phir wo card jiska naam usme hai, phir uska bataya card, aur aise hi, jab tak koi card `0` na bole.

**Team jo bhi card padhti hai, unke points usi kram me print karo jisme wo padhe gaye.**

Cards arrays me rakhi nodes ki ek chain hain: `val[i]` node `i` ki value hai, aur `nxt[i]` agle node ki taraf uska arrow, jahan `0` matlab null. Tum arrays ko seedha follow kar sakte ho, ya pointers (C++) ya references (Java) wale asli nodes bana kar unpar chal sakte ho. Dono theek hain.

Function `walkChain(start, val, nxt)` likho (Python aur C me: `walk_chain`). Ye `start` se padhe gaye cards ki values kram me lautata hai.

Kuch baatein dhyan me rakho:

- `s` se chain hamesha `0` par khatam hoti hai. Usme koi card do baar nahi padha jaata.
- Jin cards tak team kabhi nahi pahunchti, wo kahin bhi point kar sakte hain. Unse fark nahi padta.
- Card `s` khud hamesha padha jaata hai, to jawab me kam se kam 1 number hai.
- Agla card `nxt[cur]` hai, `cur + 1` **nahi**. Chain kisi bhi kram me idhar-udhar kood sakti hai.
