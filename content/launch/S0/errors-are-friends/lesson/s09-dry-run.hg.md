**Udaharan 4: debug print kaam karte hue.** Ek school hall me kursiyon ki `rows` rows hain aur har row me `perRow` kursiyaan. Program seats ki ginti chhaapta hai. Maan lo aapka jawab galat tha aur aap values dekhna chahte the, isliye ek debug line jodi.

Input `12 8` ke liye slider follow karo. Debug line `DEBUG rows=12 perRow=8 seats=96` ko **error stream** me chhaapti hai. Jo output judge jaanchta hai wo bilkul `96` hi rehta hai. Values sahi dikhein to bug kahin aur hai; koi value galat dikhe to mil gaya ki kahan dekhna hai.

| Iske baad | rows | perRow | seats | output |
|---|---|---|---|---|
| read | 12 | 8 | – | – |
| `seats = rows * perRow` | 12 | 8 | 96 | – |
| debug line | 12 | 8 | 96 | – |
| print | 12 | 8 | 96 | `96` |

Aakhri kadam, hamesha: debug line hata do.
