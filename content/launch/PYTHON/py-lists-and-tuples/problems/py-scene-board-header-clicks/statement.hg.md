Film scenes ke board ko har column header tap par dobara sort karo. Har scene tuple `(number, place, cast, minutes)` hai.

Tap poore board ko us column se sort karta hai, **up** (chhota pehle) ya **down** (bada pehle). Jo scenes us column me barabar hain wo **tap se theek pehle wala order rakhte hain**, dono directions me.

**Function `click_sort(scenes, clicks)` likho.** `scenes` shuru ka board hai aur `clicks` pairs `(column, direction)` ki list hai, tap ke order me. Final order me scene numbers ki **list return karo**. Column `place`, `cast` ya `minutes` hai, direction `up` ya `down`.
