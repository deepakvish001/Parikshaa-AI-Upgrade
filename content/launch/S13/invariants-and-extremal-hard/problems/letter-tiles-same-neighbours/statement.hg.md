Ek khilone wala letter tiles ki ek row bechta hai. Har tile alphabet ke pehle `k` chhote letters me se koi bhi dikha sakti hai. Abhi row me string `s` dikh rahi hai.

Ek bachcha is row se khelta hai. Ek move me bachcha aisi tile chunta hai jo row ke sire par nahi hai aur jiske **baayein aur daayein padosi ek hi letter dikhate hain**. Phir is tile ko `k` letters me se kisi me bhi badla ja sakta hai. Padosiyon wala letter bhi allowed hai.

Jaise, `cat` me kuch nahi badla ja sakta. `cac` me `k = 3` ke saath beech wali tile `a`, `b` ya `c` ban sakti hai.

Bachcha jitne chahe utne moves kar sakta hai, ek bhi nahi to bhi theek.

**Batao row kitni alag strings dikha sakti hai**, `s` ko milakar, modulo `998244353`.

Function `countRows(k, s)` likho (Python aur C me: `count_rows`) jo ek row ke liye ye ginti lautaye.
