Ek student ne exam office ko naye helper ki screen dikhayi: rules mein quote marks ke andar likha hai "a fine of Rs 50". Rule book Rs 500 kehti hai. Quote marks ke andar ke shabd sarkaari lagte the, aur kisi ne nahi dekha ki wo source mein hain ya nahi.

Ab har quote dhoondha jaata hai, aur page us jagah ko peela karta hai. Model dheele haath se copy karta hai, aur wo theek hai: chhote bade akshar alag, quote marks alag, jahan source mein space hai wahan line break, ya jahan usne kuch chhoda wahan teen dots.

**`find_quote(source, quote, least)` likho.** Dono texts ko unke **words** se milaya jaata hai. Word matlab spaces ya line breaks ke beech ka tukda, jiske dono siron se `EDGE` ke characters hata diye gaye hon; `EDGE` program mein diya hai aur usme `. , ; : ! ? ( ) [ ]`, saare quote marks aur `…` hain. Jis tukde mein kuch na bache wo word nahi hai. Do words barabar hain agar `lower()` ke baad ek jaise hon.

- Quote mein `...` ya `…` use **parts** mein baant-ta hai. Bina words wale parts nahi gine jaate.
- Quote mein kul `least` se kam words hon to `None` return karo: do teen aam shabd kuch saabit nahi karte.
- Ek part ke words source mein theek ek ke baad ek hone chahiye, poore words ki tarah. Pehla part us **pehli** jagah liya jaata hai jahan wo hai, har agla part pichhle part ke **ant ke baad** ki pehli jagah par.
- Koi part aise na mile to `None` return karo.

Warna `[start, end]` return karo, `source` ke asli characters mein gina hua: `source[start:end]` pehle mile hue word ke pehle akshar se shuru hota hai aur aakhri word ke aakhri akshar par khatam, bahar ke `EDGE` characters ke bina.
