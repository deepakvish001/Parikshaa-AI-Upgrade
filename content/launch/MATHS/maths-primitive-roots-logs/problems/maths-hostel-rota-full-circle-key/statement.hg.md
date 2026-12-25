Hostel me lockers `1` se `m - 1` tak numbered hain. Sirf wahi lockers **use me** hain jinke number ka `m` ke saath koi common factor nahi. Warden `1` se `m - 1` tak ek key `g` chunta hai aur lockers `g^1, g^2, g^3, …` saaf karta hai, har ek ko `m` se divide karne ka remainder lekar.

Key **full** hai agar ye list use wale har locker tak pahunche aur kisi aur tak nahi. Aisi key ko modulo `m` ka primitive root kehte hain; kai `m` ke liye aisi koi key hoti hi nahi.

**Har case me batao kitni full keys hain, aur `x` par ya uske baad pehli full key.** Agar `x` se `m - 1` tak koi na ho, to sabse chhoti full key lo. Agar `m` ki koi full key nahi, to `-1` print karo.

Function `rotaKey(m, x)` likho (Python aur C me: `rota_key`).
