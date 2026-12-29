`n` clue cards `1` se `n` numbered hain. Card `i` par points `val[i]` aur agla card `nxt[i]` hai; `0` matlab hunt khatam. Team card `s` se shuru karke chain follow karti hai. **Team jo jo card padhti hai unke points padhne ke order me print karo.**

Cards arrays me nodes hain: `val[i]` node `i` ki value, `nxt[i]` uska arrow, `0` matlab null. Arrays follow karo ya asli nodes banao.

`walkChain(start, val, nxt)` function likho (Python aur C me: `walk_chain`) jo `start` se padhi values order me lautaaye.

- `s` se chain hamesha `0` par khatam hoti hai; us par koi card do baar nahi.
- Jin cards tak pahunchte hi nahi wo kahin bhi point kar sakte hain.
- Card `s` hamesha padha jaata hai, isliye jawab me kam se kam 1 number hai.
- Agla card `nxt[cur]` hai, `cur + 1` **nahi**.
