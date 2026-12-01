Shivpur ke mandir mele me volunteers ne `n` signboards lagaye, jinke number `1` se `n` tak hain. Board `i` par ek arrow hai jo board `nxt[i]` ki taraf point karta hai. Agar `nxt[i]` `0` hai, to board `i` par **Exit** likha hai aur trail wahin khatam hota hai.

Kuch trails **parikrama** me le jaate hain: mandir ke chaaron taraf boards ka ek loop, jahan arrows tumhe baar-baar ek aise board par wapas laate hain jisse tum guzar chuke ho.

Ek parivaar board `s` se andar aata hai aur hamesha arrows ke peeche chalta hai. Organisers har entry board ke liye do numbers chahte hain:

- `mu`: loop ke pehle board tak pahunchne se **pehle** parivaar kitne alag boards se guzarta hai;
- `lam`: loop me kitne boards hain.

**Har entry ke liye `mu` aur `lam` print karo, beech me ek space. Agar trail exit par khatam hota hai, to loop nahi hai: trail ke boards ki ginti (`s` aur exit board dono gin kar) aur `0` print karo.**

Boards ek array me rakhe nodes hain: `nxt[i]` node `i` ka `next` hai, aur `0` `nullptr` / `null` ka kaam karta hai. Tum array par chal sakte ho, ya pointers (C++) ya references (Java) se asli nodes bana sakte ho.

Function `tailAndLoop(nxt, s)` likho (Python aur C me: `tail_and_loop`) jo jodi `mu`, `lam` lautaye.

Kuch baatein yaad rakho:

- `s` khud loop par ho sakta hai: tab `mu` `0` hai.
- Ek board khud ki taraf point kar sakta hai: ye `1` board ka loop hai.
- Kai boards ek hi board ki taraf point kar sakte hain, aur jin boards tak parivaar kabhi nahi pahunchta wo kahin bhi point kar sakte hain.
- Sirf kuch variables se kaam chalane ki koshish karo, size `n` ka array nahi. Alag speed ke do pointers kaafi hain.
