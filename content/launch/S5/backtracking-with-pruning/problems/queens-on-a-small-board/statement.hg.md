Kendriya Vidyalaya, Jabalpur ke chess club ke paas kai size ke cardboard boards hain. Size `n` ke board me `n` rows aur `n` columns hain. Iyer sir club ko har size ke liye ek puzzle dete hain: board par `n` queens aise rakho ki **koi do queens ek doosre par attack na karein**.

Queen apni row, apne column, aur apne dono diagonals ki har cell par attack karti hai. To do queens ek row, ek column, ya ek diagonal share nahi kar sakti.

Kyunki koi do queens ek row share nahi karti, har row me theek ek queen hai. To board `n` columns ki ek list hai: row `1` ki queen ka column, phir row `2` ka, aur aise hi aage. Rows aur columns ka number `1` se `n` tak hai.

Jaise, size `4` ke board par 2 tareeke hain: `2 4 1 3` aur `3 1 4 2`. Pehle wale me row `1` ki queen column `2` me hai, row `2` ki queen column `4` me, aur aise hi aage.

**Har size ke liye tareekon ki ginti print karo. Phir in column lists ke dictionary order me pehla board print karo, ya `none` agar koi tareeka nahi.** Dictionary order pehle row `1` ko tulta hai, phir row `2` ko, aur aise hi aage; size `4` ke liye pehla board `2 4 1 3` hai.

Ise ek recursive function `placeQueens(r, n, colOf, colUsed, d1, d2, first)` se likho (Python aur C me: `place_queens`; starter tumhari language ke exact parameters dikhata hai). Code ke andar rows aur columns `0` se shuru hote hain. Rows `0` se `r − 1` tak me pehle se queen hai, aur `colOf[i]` row `i` ki queen ka column hai. Teen arrays yaad rakhte hain ki kya attack me hai: column `c` ke liye `colUsed[c]`, ek diagonal ke liye `d1[r + c]` aur doosre ke liye `d2[r − c + n − 1]`. Function row `r` ke har column `c` ko left se right try karta hai, teen me se koi mark laga ho to use **turant chhod deta hai**, warna queen rakhta hai, marks lagata hai, row `r + 1` ke liye khud ko call karta hai, aur marks phir hata deta hai. Jab har row me queen ho jaaye, to agar ye pehla board hai to uski copy rakh leta hai. Ye lautata hai ki usne kitne boards dhoondhe.
