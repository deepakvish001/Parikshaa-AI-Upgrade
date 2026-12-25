Gully cricket ke scorer ne phone mein `n` entries type ki hain. Kuch sahi poore numbers hain, baaki junk hain jaise `4x` ya `--2`.

**Method `static int readRuns(String entry, int fallback)` likho.** Agar `entry` ko Java ka `Integer.parseInt` ek `int` ki tarah padh sakta hai, to wo number return karo. Nahi to `fallback` return karo. Aage `+` ya `-` ka sign chalta hai. Jo number `int` ke liye bahut bada ya bahut chhota hai, wo bhi junk hai.

Program har entry par tumhara method call karta hai aur sahi entries ka total aur junk entries ki ginti print karta hai.
