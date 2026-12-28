Ludhiana mein Gurmeet ki kirana dukaan mein doodh aur cold drinks ka ek fridge hai. Ek sasta sensor uska temperature padhta hai. Kabhi kabhi sensor uchhal jaata hai, aur ek ajeeb reading baad ke har hisaab ko bigaad deti hai. Isliye har reading ko `lo` se `hi` ki hadd ke andar rakha jaata hai:

- `lo` se neeche ki reading `lo` ban jaati hai,
- `hi` se upar ki reading `hi` ban jaati hai,
- baaki har reading waisi hi rehti hai, wo bhi jo theek `lo` ya `hi` ho.

Yahan nayi cheez hai poore array ko ek number se compare karna: `readings < lo` se `True` aur `False` ka array milta hai, aur uska `sum()` `True` walon ko ginta hai.

**`keep_inside(readings, lo, hi)` likho.** `readings` ek 1-D array hai; `lo` aur `hi` floats hain, `lo ≤ hi`. Teen cheezein return karo: naya array, kitni readings `lo` tak uthayi gayin, aur kitni `hi` tak neeche laayi gayin.

Jab kisi case ki saari readings bina decimal point ke likhi hon, to `readings` mein poore numbers (`int64`) hote hain. Hadd mein phir bhi decimals ho sakte hain, aur naye array mein wo bane rehne chahiye. `readings` ko mat badalna.
