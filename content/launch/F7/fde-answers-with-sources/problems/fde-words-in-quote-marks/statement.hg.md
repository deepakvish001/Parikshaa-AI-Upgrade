**`find_quote(source, quote, least)` likho: dhoondho ki model ka quote source mein kahan hai, chahe wo dheele haath se copy hua ho.**

Helper ne quote kiya "a fine of Rs 50"; rule book Rs 500 kehti hai. Asli quote mein bhi chhote bade akshar, quote marks ya line breaks alag ho sakte hain, ya chhode hue hisse ki jagah teen dots.

Dono texts ko unke **words** se milaya jaata hai:

- Word matlab spaces ya line breaks ke beech ka tukda, jiske dono siron se `EDGE` ke characters hata diye gaye hon. Diye hue `EDGE` mein `. , ; : ! ? ( ) [ ]`, saare quote marks aur `…` hain. Jis tukde mein kuch na bache wo word nahi hai.
- Do words barabar hain agar `lower()` ke baad ek jaise hon.

Niyam:

1. Quote mein `...` ya `…` use **parts** mein baant-ta hai. Bina words wale parts nahi gine jaate.
2. Quote mein kul `least` se kam words hon to **`None` return karo**.
3. Ek part ke words source mein theek ek ke baad ek hone chahiye, poore words ki tarah.
4. Pehla part us **pehli** jagah liya jaata hai jahan wo hai, har agla part pichhle part ke **ant ke baad** ki pehli jagah par. Koi part na mile to **`None` return karo**.

Warna **`[start, end]` return karo**, `source` ke asli characters mein gina hua: `source[start:end]` pehle mile hue word ke pehle akshar se shuru hota hai aur aakhri word ke aakhri akshar par khatam, bahar ke `EDGE` characters ke bina.
