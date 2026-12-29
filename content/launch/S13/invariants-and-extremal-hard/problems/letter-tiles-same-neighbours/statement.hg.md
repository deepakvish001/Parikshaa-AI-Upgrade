**Letter tiles ki row kitni alag strings dikha sakti hai, `s` ko milakar, modulo `998244353`, ye gino.** Har tile pehle `k` small letters me se koi bhi dikha sakti hai.

Ek move me aisi tile chuno jo sire par nahi hai aur jiske **left aur right neighbours same letter dikhate hain**. Us tile ko `k` letters me se kisi me bhi badal sakte ho, neighbours wale letter me bhi.

Jaise, `cat` me kuch nahi badalta. `cac` me `k = 3` ke saath beech wali tile `a`, `b` ya `c` ban sakti hai.

Jitne chaho moves karo, zero bhi.

`countRows(k, s)` likho (Python aur C me: `count_rows`) jo ek row ke liye ye ginti lautaye.
