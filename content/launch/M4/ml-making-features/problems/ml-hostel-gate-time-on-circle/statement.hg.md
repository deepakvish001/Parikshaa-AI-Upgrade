Har entry ke time aur date ko circle ke points mein badlo, taaki paas ke pal paas ke numbers banein. Sade numbers mein 23:50 minute 1430 hai aur 00:10 minute 10, par beech mein sirf 20 minute hain. Waise hi 31 December, 1 January ke bagal mein hai.

Chakkar ka hissa $f$ beet chuka ho ($0 \le f < 1$), to point hai

$$\left( \sin(2 \pi f), \; \cos(2 \pi f) \right)$$

angle radians mein.

- **Time** ke liye $f$ din ka beeta hissa hai. Din mein 1440 minute hain, aur 00:00 par kuch nahi beeta. (Jaise 23:50 par lagbhag poora chakkar beet chuka hai.)
- **Date** ke liye $f$ saal ka beeta hissa hai: is date se **pehle** ke poore din (usi saal ke), bhaag us saal ke din. 1 January par kuch nahi beeta. Yahan din ka time nahi gina jaata.

Saal mein 366 din (29 February ke saath) tab hain jab wo 4 se bhaag ho par 100 se nahi, ya 400 se bhaag ho. Baaki har saal mein 365 din.

**`gate_features(stamps, gate)` likho.** `stamps` poore numbers ka 2-D array hai, har entry ki ek row, columns year, month, day, hour, minute. `gate` din ka minute hai 0 se 1439 tak, jab gate band hota hai.

Har entry ke paanch columns wala **2-D float array return karo**: time ka sine aur cosine, date ka sine aur cosine, aur **gap**: daily circle par entry ke time aur `gate` ke beech chhote raaste se kitne minute. Gap mein dates ka koi role nahi. `stamps` mat badalna.
