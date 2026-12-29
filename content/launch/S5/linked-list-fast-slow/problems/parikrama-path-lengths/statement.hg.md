`n` signboards `1` se `n` tak numbered hain. Board `i`, board `nxt[i]` ko point karta hai, ya `nxt[i]` `0` hai, yaani **Exit**. Ek family board `s` se aati hai aur hamesha arrow follow karti hai. Kuch raaste boards ke loop me chale jaate hain.

- `mu`: loop ke pehle board se **pehle** kitne alag boards aate hain;
- `lam`: loop me kitne boards hain.

**Har entry ke liye `mu` aur `lam` print karo. Raasta exit par khatam ho to raaste ke boards ki ginti (`s` aur exit board samet) aur `0` print karo.**

Boards ek array me nodes hain: `nxt[i]` node `i` ka `next` hai, aur `0`, `nullptr` / `null` ka kaam karta hai. Array par chal sakte ho ya asli nodes bana sakte ho.

`tailAndLoop(nxt, s)` function likho (Python aur C me: `tail_and_loop`) jo pair `mu`, `lam` lautaaye.

- `s` khud loop par ho to `mu` `0` hai.
- Board khud ko point kar sakta hai: wo `1` board ka loop hai.
- Kai boards ek hi board ko point kar sakte hain, aur jin tak pahunchte hi nahi wo kahin bhi point kar sakte hain.
- Sirf kuch variables use karne ki koshish karo, size `n` ka array nahi. Alag speed wale do pointers kaafi hain.
