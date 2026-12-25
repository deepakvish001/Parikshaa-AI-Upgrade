Ek printing press ke paas `r` rows aur `c` columns ke letter tiles ka ek page hai. Worker plate ka ek square hissa **ulta** laga sakta hai: wo 180 degree ghoom jaata hai. Letters aise tiles hain jinki apni koi shape nahi, isliye sirf unki jagah badalti hai.

Page ka ek `k × k` block **hidden** hai agar use 180 degree ghumane par wo original page ke kisi `k × k` block ke barabar ho. Wo block kahin bhi ho sakta hai: pehle wale ko overlap kare, ya wahi ho.

**Sabse bada `k` batao jiske liye koi hidden block hai, aur us block ki upar wali row aur baayan column.** Agar is size ke kai hidden blocks hain, to sabse chhoti row wala lo, phir sabse chhota column.

Function `upsideSquare(page)` likho (Python aur C me: `upside_square`) jo `k`, row aur column lautaye. Rows aur columns 1 se shuru hote hain.
