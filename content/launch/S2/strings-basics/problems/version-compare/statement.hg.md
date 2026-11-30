Kendriya Vidyalaya ke computer lab me Fernandes sir 40 purane tablets par **Padhai** learning app ko update rakhte hain. Har app version `1.10.3` jaisa likha hota hai: poore numbers jinhe **parts** kehte hain, dots se jude hue. Koi file install karne se pehle unhe jaanna hota hai ki do versions me kaunsa **naya** hai.

Do versions ko **part-dar-part, baayen se**, milaya jaata hai, aur har part ko **number** ki tarah padha jaata hai:

- pehle parts milao; agar alag hain, to bada number naya version hai;
- agar barabar hain, to doosre parts milao, aur aise hi aage;
- agar ek version ke parts khatam ho jaayein, to har **gayab part 0 ginta hai**.

To `1.10`, `1.9` se naya hai, kyunki doosre parts 10 aur 9 hain, aur 10 bada hai. `2.0` aur `2` **same** version hain, kyunki `2` ka gayab doosra part 0 ginta hai. Aage ke zeros number nahi badalte: `1.01` aur `1.1` same hain.

Tumhe versions ke `t` pairs milte hain. **Har pair `a b` ke liye `FIRST` print karo agar `a` naya hai, `SECOND` agar `b` naya hai, ya `SAME`.**

Function `compareVersions(a, b)` likho. Ye `1` lautaye agar `a` naya hai, `-1` agar `b` naya hai aur `0` agar dono same hain. Iske aas-paas ka program pairs padhta hai aur shabd print karta hai.

Versions ko seedhi strings ki tarah mat milao: dictionary order me `1.10`, `1.9` se pehle aata hai, jo yahan galat jawab hai. Har part ko digits se padho, jaise `x = x * 10 + (c - '0')`.
