Railway ki do branch lines Bhusawal junction pahunchne se pehle ek trunk line se milti hain. Railway apne stations ek table me rakhti hai: `n` stations hain, jinke number `1` se `n` tak hain. Station `i` ka ek station code `val[i]` hai, aur uski track station `nxt[i]` tak jaati hai. Agar `nxt[i]` `0` hai, to line station `i` par khatam hoti hai.

Ek goods train station `a` se chalti hai, aur ek passenger train station `b` se. Har train tracks ke peeche chalti hai jab tak uski line khatam na ho. Do lines ka aakhri hissa shared ho sakta hai, akshar Y ki tarah: ek baar common station par pahunche, to uske baad ka har station bhi common hai. Ya wo kabhi milti hi nahi.

**Har trains ki jodi ke liye us pehle station ka number print karo jisse dono trains guzarti hain. Agar koi station dono lines par nahi hai, to `-1` print karo.**

Station codes dohra sakte hain: do alag stations ka code ek ho sakta hai, jaise do chhote kasbon ka naam Rampur ho sakta hai. "Wahi station" matlab wahi **station number**, wahi code kabhi nahi.

Stations arrays me rakhe nodes hain: `val[i]` node `i` ki value hai, `nxt[i]` uska `next` hai, aur `0` `nullptr` / `null` ka kaam karta hai. Tum arrays par chal sakte ho, ya pointers (C++) ya references (Java) se asli nodes bana sakte ho.

Function `firstCommon(nxt, a, b)` likho (Python aur C me: `first_common`) jo wo station lautaye, ya `-1`.

Kuch baatein yaad rakho:

- `a` se line aur `b` se line kabhi loop nahi karti; har ek `0` tak pahunchti hai.
- `a` aur `b` ek hi station ho sakte hain, aur ek start doosri line par pada ho sakta hai.
- Milne se pehle dono lines ki lambai bahut alag ho sakti hai.
- Sirf kuch variables se kaam chalane ki koshish karo, marks ka array nahi. Do pointers kaafi hain.
