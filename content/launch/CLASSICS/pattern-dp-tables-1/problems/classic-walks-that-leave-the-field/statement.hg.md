`rows` × `cols` chaukor plots wale khet se bakri ko bahar le jaane wale walks gino. Khet ke chaaron taraf koi baad (fence) nahi hai. Bakri row `r` aur column `c` wale plot se shuru karti hai. Rows aur columns 1 se gine jaate hain.

Ek move me bakri 1 plot upar, neeche, left ya right jaati hai. Wo **zyada se zyada `moves` moves** kar sakti hai. Khet ke bahar kadam rakhte hi uska walk khatam ho jaata hai.

**Wo alag-alag walks gino jo bakri ko khet se bahar le jaate hain.** Do walks alag hain agar unki directions ki list alag hai. Bakri ek plot par kai baar ja sakti hai. Ginti bahut badi ho sakti hai, isliye use modulo `1000000007` me lautao.

Function `countEscapes(rows, cols, moves, r, c)` likho (Python aur C me: `count_escapes`).
