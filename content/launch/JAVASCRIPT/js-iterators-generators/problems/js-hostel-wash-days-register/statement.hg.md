Hostel mein ek room ko washing machine din `first` ko milti hai, phir har `gap` din par, din `last` tak. Jo din `off` ka multiple hai us din machine band rehti hai, aur wo din chhod diya jaata hai.

**Generator function `washDays(first, gap, off, last, note)` likho.** Ye washing days ko order mein yield karta hai. Ye `note` se register bhi bharta hai:

- kaam shuru hote hi `note("open")` call karta hai, yaani pehle `next()` par, generator banne par nahi;
- jab koi `next()` aur din na paaye, tab `note("close")` call karta hai.

Driver slots `0`, `1`, `2` mein generators rakhta hai: `make s` ek banata hai (aur `made` print karta hai), `next s` ek baar `next()` call karta hai, `rest s k` tab tak `next()` call karta hai jab tak `k` din na mil jaayein ya din khatam na hon.
