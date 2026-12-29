**Class `BarberShop` likho**, jo `new BarberShop(k)` se banti hai: ek nai, **ek cutting chair** aur `k` wait karte students ki bench. Koi na ho to nai sota hai.

- `boolean visit(int id)` student ka thread call karta hai. Agar bench par pehle se `k` students baithe hain to turant `false` lautao. Nahi to wo baith jaata hai, aur call `true` **uski apni haircut khatam hone ke baad hi** lautati hai. Cutting chair wala bench par nahi ginte.
- `int call()` nai ka thread call karta hai. Bench khaali ho to wo sota hai, phir jo **sabse der se** wait kar raha hai use chair par bulata hai aur uska `id` lautata hai.
- `void done()` nai tab call karta hai jab haircut ho jaaye. Ye usi student ko, aur sirf use, jaane deta hai.
- `void close()` din ke ant mein ek baar call hota hai. Uske baad `call()` wait kar rahe students ko serve karta hai aur phir `-1` lautata hai.
