`n` railway stations `1` se `n` tak numbered hain. Station `i` ka code `val[i]` hai, aur uski track station `nxt[i]` tak jaati hai; `0` matlab line `i` par khatam. Ek train station `a` se chalti hai aur doosri station `b` se, aur har ek track par ant tak jaati hai. Dono lines ka aakhri hissa common ho sakta hai, letter Y ki tarah, ya wo kabhi na milein.

**Har pair ke liye us pehle station ka number print karo jahan se dono trains guzarti hain, ya `-1` agar koi station dono lines par nahi.**

"Same station" matlab same **station number**, same code kabhi nahi: codes repeat ho sakte hain.

Stations arrays me nodes hain: `val[i]` node `i` ki value, `nxt[i]` uska `next`, aur `0`, `nullptr` / `null` ka kaam karta hai. Arrays par chal sakte ho ya asli nodes bana sakte ho.

`firstCommon(nxt, a, b)` function likho (Python aur C me: `first_common`) jo wo station lautaaye, ya `-1`.

- Koi line loop nahi karti; dono `0` tak pahunchti hain.
- `a` aur `b` same station ho sakte hain, aur ek start doosri line par ho sakta hai.
- Milne se pehle dono lines ki lambai bahut alag ho sakti hai.
- Sirf kuch variables use karne ki koshish karo, marks ka array nahi. Do pointers kaafi hain.
