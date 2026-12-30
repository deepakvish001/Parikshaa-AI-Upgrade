**Gully cricket final ke liye ek class `ScoreSheet` likho: scorer save karta rehta hai, har reader sheet ko waisa dekhta hai jaisi wo uske open karte samay thi, aur jo scores ab koi nahi dekh sakta wo phenk diye jaate hain.**

- `save(changes)`: `changes` `(player, score)` ki list hai, har player zyada se zyada ek baar. Pehla save number `1` hai, agla `2`, aur aise hi aage. Usme har player ke liye save ek naya **version** banata hai, `(number, score)`.
- `open()`: ek naya reader aata hai. Uske liye ek ticket lautao, koi bhi value jo tum chuno. Wo sheet ko waisa dekhta hai jaisi wo ab tak ke aakhri save ke baad hai; baad ke saves usse chhupe rehte hain.
- `read(ticket, player)`: wo score lautao jo ye reader dekhta hai: player ke jin versions ka number is reader ke `open` se pehle ke aakhri save se bada nahi hai, unme sabse bade number wala. Aisa version na ho to `None` lautao.
- `close(ticket)`: ye reader jaata hai. Uska ticket phir istemaal nahi hota.
- `kept(player)`: player ke jo versions tumhare object me ab bhi hain unki list lautao, sabse chhota number pehle. Jo player kabhi save nahi hua uske liye ye khaali hai.

**Kya rakhna hai.** Version zaroori hai agar wo player ka sabse naya hai, ya kam se kam ek khula reader use dekhta hai. Baaki har version us `save` ya `close` ke lautne tak ja chuka ho jisne use bekaar kiya. Isme do zaroori versions ke **beech** ka version bhi aata hai.

Kai readers ek saath khule ho sakte hain, aise bhi ki unke `open` calls ke beech koi save na ho. Reader pehle save se pehle bhi open kar sakta hai; use koi score nahi dikhta.

**Java, C++ aur JavaScript me.**

- Ticket Java aur C++ me `int` hai; JavaScript me wo koi bhi value ho sakti hai.
- Java aur C++ me `changes` `Change` (`player`, `score`) ki list hai, aur `kept` `Version` (`number`, `score`) ki list lautata hai. JavaScript me ye arrays hain, jinme `{ player, score }` aur `{ number, score }` hote hain.
- `None` ki jagah `read` Java (type `Integer`) aur JavaScript me `null` lautata hai, aur C++ me `nullopt` (type `optional<int>`).
