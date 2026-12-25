Hostel mess har khana lene wale student ko number wala token deti hai. Token `101` se shuru hote hain aur ek-ek badhte hain. **Wo kabhi dobara shuru nahi hote, naye din par bhi nahi.** Mess aaj serve hui plates ki ginti bhi rakhti hai.

**Function `int serve(int plates)` likho.**

- Agar `plates` `1` ya zyada hai, to use global variable `today_plates` mein jodo aur agla token number return karo.
- Agar `plates` `0` ya kam hai, to kuch mat badlo, token mat do aur `-1` return karo. Jo number use nahi hua wo agle valid student ko milta hai.

Uske aas paas ka program likha hua hai. Wo `today_plates` define karta hai, aur din ke ant mein mess band hone par use print karke wapas `0` kar deta hai. Token ka hisaab sirf tumhare function ka kaam hai: program unki koi ginti nahi rakhta.
