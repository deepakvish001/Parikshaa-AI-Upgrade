Flight simulator me `n` lamps ka ek panel hai, ek row me, number `1` se `n`. Shuru me saare lamps **off** hain. `m` switches hain. Switch `i` ek strip se juda hai: use flip karne par `l` se `r` tak ka har lamp badal jaata hai (off se on, on se off).

Emergency drill ke liye instructor ko ek pattern `target` chahiye, jo `0` (off) aur `1` (on) ki string hai. Cadet switches ka ek **set** chunti hai aur har chuna hua switch ek baar flip karti hai. Order matter nahi karta.

**Gino ki switches ke kitne sets panel ko theek `target` pattern me chhodte hain.** Do sets alag hain agar koi switch ek me hai aur doosre me nahi. Same strip wale do switches phir bhi alag switches hain.

Count bahut bada ho sakta hai, isliye use modulo `10^9 + 7` me do. Agar koi set kaam nahi karta, to count `0` hai.

Function `countChoices(target, switches)` likho (Python aur C me: `count_choices`) jo ye count lautaye.
