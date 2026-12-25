Ek dye lab me indigo ka ek vat hai. Har din vat ka ek **strength code** hota hai, `0` se `998244352` tak ka number. Pehle `k` dinon ke codes diye hain.

Din `k` ke baad kisi din ka code usse pehle ke `k` dinon se banta hai. Agar `a[n]` din `n` ka code hai, to

`a[n] = (c1 · a[n-1] + c2 · a[n-2] + ... + ck · a[n-k]) mod 998244353`.

`m` dinon par ek chemist vat ko theek karta hai. Aise din `t` par niyam nahi lagta: din `t` ka code **theek** `v` **set** kar diya jaata hai. Baad ke saare din niyam me yahi theek kiya hua code lete hain, aur usse pehle ke baaki din jaise the waise hi rehte hain.

**Din `d` ka code batao.** Agar din `d` khud theek karne ka din hai, to uska code wahi value hai jo set ki gayi.

Function `vatOnDay(rule, first, visits, d)` likho (Python aur C me: `vat_on_day`) jo din `d` ka code lautaye.
