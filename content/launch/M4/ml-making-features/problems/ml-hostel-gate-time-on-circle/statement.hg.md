Pune ke ek hostel ka gate likhta hai ki har student kab andar aaya. Seedhe numbers mein 23:50 minute 1430 hai aur 00:10 minute 10. Wo door lagte hain, par unke beech sirf 20 minute hain. Isi tarah 31 December, 1 January ke bagal mein hai. Isliye time ek **circle par point** ban jaata hai, jo din mein ek chakkar lagata hai, aur date us circle par point jo saal mein ek chakkar lagata hai.

Agar chakkar ka $f$ hissa nikal chuka hai ($0 \le f < 1$), to point hai

$$\left( \sin(2 \pi f), \; \cos(2 \pi f) \right)$$

jahan angle radians mein hai.

- **Time** ke liye $f$ din ka wo hissa hai jo nikal chuka. Din mein 1440 minute hain, aur 00:00 par kuch nahi nikla.
- **Date** ke liye $f$ saal ka wo hissa hai jo nikal chuka: us saal mein is date se **pehle** ke poore din, us saal ke dino ki ginti se divide. 1 January ko kuch nahi nikla. Din ka time yahan nahi gina jaata.

Saal mein 366 din hain, 29 February ke saath, agar wo 4 se divide hota hai par 100 se nahi, ya agar wo 400 se divide hota hai. Baaki har saal mein 365 din hain.

**`gate_features(stamps, gate)` likho.** `stamps` whole numbers ka 2-D array hai jisme har entry ki ek row hai aur paanch columns: year, month, day, hour, minute. `gate` din ka ek minute hai, 0 se 1439 tak, jab gate band hota hai.

2-D float array return karo jisme har entry ke paanch columns hon: time ka sine aur cosine, date ka sine aur cosine, aur **gap**: daily circle par entry ke time aur `gate` ke beech kitne minute hain, chhote raaste se. Gap mein date ka koi kaam nahi. Haath se nikaalo ki gap do minute numbers se kaise milta hai. `stamps` ko mat badalna.
