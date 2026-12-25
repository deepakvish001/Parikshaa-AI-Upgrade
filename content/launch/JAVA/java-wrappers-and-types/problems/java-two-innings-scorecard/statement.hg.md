Club match mein do innings hain. Har player ke liye program do `Integer` values `a` aur `b` rakhta hai. Jis innings mein player ne batting nahi ki, wahan `null` hai. Scores mein bonus aur penalty points hain, isliye wo negative ho sakte hain.

**Do methods likho.** `static String compare(Integer a, Integer b)` return karta hai:
- `NONE` agar dono `null` hain
- `ONE` agar theek ek `null` hai
- `SAME` agar dono numbers barabar hain
- `UP` agar `b` `a` se bada hai, nahi to `DOWN`

`static int total(Integer a, Integer b)` sum return karta hai, `null` ko `0` maan kar.
