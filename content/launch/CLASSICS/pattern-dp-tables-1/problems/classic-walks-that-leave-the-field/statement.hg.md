Meena ke farm me `rows` × `cols` chaukor plots ka ek khet hai. Uske chaaron taraf koi baad (fence) nahi hai. Uski bakri row `r` aur column `c` wale plot par khadi hai. Rows aur columns 1 se gine jaate hain.

Ek move me bakri 1 plot upar, neeche, left ya right jaati hai. Wo **zyada se zyada `moves` moves** kar sakti hai. Jaise hi wo khet ke bahar kadam rakhti hai, uska walk khatam ho jaata hai.

**Wo alag-alag walks gino jo bakri ko khet se bahar le jaate hain.** Do walks alag hain agar unki directions ki list alag hai. Bakri ek plot par kai baar ja sakti hai. Ginti bahut badi ho sakti hai, isliye use modulo `1000000007` me lautao.

Function `countEscapes(rows, cols, moves, r, c)` likho (Python aur C me: `count_escapes`).
