**Ek linear recurrence me din `d` ka code batao, jahan kuch din overwrite hote hain.** Har din ka code `0` se `998244352` tak hai. Pehle `k` dino ke codes diye hain.

Din `k` ke baad, agar `a[n]` din `n` ka code hai:

`a[n] = (c1 · a[n-1] + c2 · a[n-2] + ... + ck · a[n-k]) mod 998244353`.

Diye gaye `m` dino par correction hota hai: aise din `t` par niyam nahi lagta, code **theek** `v` **set** kar diya jaata hai. Baad ke saare din yahi naya code lete hain; pehle ke din waise hi rehte hain.

Agar din `d` khud correction wala din hai, to uska code set ki hui value hai.

`vatOnDay(rule, first, visits, d)` likho (Python aur C me: `vat_on_day`) jo din `d` ka code lautaye.
