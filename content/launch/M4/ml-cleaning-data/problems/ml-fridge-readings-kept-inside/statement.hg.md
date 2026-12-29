Fridge ki har temperature reading ko `lo` se `hi` ki range ke andar rakho, aur gino ki kitni badli:

- `lo` se neeche wali reading `lo` ban jaati hai,
- `hi` se upar wali reading `hi` ban jaati hai,
- baaki har reading waisi hi rehti hai, wo bhi jo theek `lo` ya `hi` ho.

Yahan nayi cheez hai poore array ko ek number se compare karna: `readings < lo` `True` aur `False` ka array deta hai, aur uska `sum()` `True` ginta hai.

**`keep_inside(readings, lo, hi)` likho.** `readings` 1-D array hai; `lo` aur `hi` floats hain aur `lo ≤ hi`. **Teen cheezein return karo:** naya array, kitni readings `lo` tak uthayi gayin, aur kitni `hi` tak neeche laayi gayin.

Jab kisi case ki saari readings bina decimal point ke likhi hon, `readings` mein poore numbers (`int64`) hote hain. Bounds mein tab bhi decimals ho sakte hain, aur naye array mein wo bane rehne chahiye. `readings` ko mat badalna.
