Hospital likhta hai ki har patient ne kitne minute wait kiya. Head nurse ko har patient ke do labels chahiye.

1. Fixed limits `a < b` se ek **word**: `a` se kam wait `short`, `a` se lekar `b` se kam tak `medium`, aur `b` ya usse zyada `long`.
2. `1` se `k` tak ek **group number**: patients ko sabse kam wait se sabse zyada wait tak line mein lagao (barabar wait par jo list mein upar hai wo pehle) aur line ko **barabar size** ke `k` groups mein kaato. Pehla group `1` hai. Patients ki ginti hamesha `k` ka multiple hai.

**Function `label_waits(wait, a, b, k)` likho.** `wait` whole numbers ki Series hai. Input ke order mein do lists return karo: words, aur group numbers (whole numbers).
