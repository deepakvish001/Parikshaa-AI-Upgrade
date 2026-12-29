Do innings mein player ke scores `a` aur `b` ke liye **do methods likho**. Dono `Integer` hain; `null` matlab batting nahi ki. Scores negative ho sakte hain (bonus aur penalty points).

`static String compare(Integer a, Integer b)` return karta hai:
- `NONE` agar dono `null` hain
- `ONE` agar theek ek `null` hai
- `SAME` agar dono numbers barabar hain
- `UP` agar `b` `a` se bada hai, nahi to `DOWN`

`static int total(Integer a, Integer b)` sum return karta hai, `null` ko `0` maan kar.
