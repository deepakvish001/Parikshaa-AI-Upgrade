**`Fan` class likho**, kamre ka ek fan jo hamesha chaar speed mein se ek par hota hai, aur kahin nahi.

`Speed` enum diya hua hai. Uske constants, ruke hue se sabse tez tak, `OFF`, `LOW`, `MEDIUM` aur `HIGH` hain.

- `Fan()`: naya fan `OFF` par hota hai.
- `speed()` abhi ki speed return karta hai, `Speed` ka ek constant (text nahi, number nahi). Poochhne se kuch nahi badalta.
- `next()` ek step tez karta hai: `OFF` se `LOW`, `LOW` se `MEDIUM`, `MEDIUM` se `HIGH`. `HIGH` par mana ho jaata hai.
- `previous()` ek step dheema karta hai: `HIGH` se `MEDIUM`, `MEDIUM` se `LOW`. `LOW` aur `OFF` par mana ho jaata hai: **fan ko sirf `off()` band karta hai**.
- `off()` kisi bhi doosri speed se `OFF` par le jaata hai. `OFF` par mana ho jaata hai.

`next()`, `previous()` aur `off()` true return karte hain jab speed badli ho. Mana hua call false return karta hai aur fan ko waisa hi chhodta hai.

Ek ghar mein kai fan hote hain. Tumhari class ke aas paas ka program kai fan banata hai aur unhe baari baari chalata hai, isliye ek ko ghumane se doosra na badle.

Naam chaaron languages mein wahi hain.
