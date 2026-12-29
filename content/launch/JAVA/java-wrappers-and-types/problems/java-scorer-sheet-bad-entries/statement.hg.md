**Method `static int readRuns(String entry, int fallback)` likho** jo type ki hui entry ko number banaye.

Agar `entry` ko Java ka `Integer.parseInt` ek `int` ki tarah padh sakta hai, to wo number return karo. Nahi to `fallback` return karo. Aage `+` ya `-` ka sign chalta hai. `4x` ya `--2` jaisi entries junk hain, aur jo number `int` ke liye bahut bada ya bahut chhota hai wo bhi junk hai.

Program `n` entries mein se har ek par tumhara method call karta hai aur sahi entries ka total aur junk entries ki ginti print karta hai.
