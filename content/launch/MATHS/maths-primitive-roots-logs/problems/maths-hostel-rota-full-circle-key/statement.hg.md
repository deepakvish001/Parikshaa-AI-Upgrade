Lockers `1` se `m - 1` tak numbered hain, aur sirf wahi **use me** hain jinke number ka `m` ke saath koi common factor nahi. `1` se `m - 1` tak ki key `g` lockers `g^1, g^2, g^3, …` saaf karti hai, har ek `m` se divide karne ka remainder lekar. Key **full** hai agar ye list use wale har locker tak pahunche aur kisi aur tak nahi. Aisi key modulo `m` ka primitive root hai; kai `m` ke liye koi hoti hi nahi.

**Har case me batao kitni full keys hain, aur `x` par ya uske baad pehli full key.** `x` se `m - 1` tak koi na ho to sabse chhoti full key lo. `m` ki koi full key nahi to `-1` print karo.

Function `rotaKey(m, x)` likho (Python aur C me: `rota_key`).
