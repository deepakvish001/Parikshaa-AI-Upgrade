Do counters ki parcel bookings ko saath lo, reject hui bookings ki list banao aur baaki ka zone pair ke hisaab se total karo.

- `north` aur `south` DataFrames hain jinke columns `id`, `src`, `dst`, `weight` hain. Dono counters apni numbering khud karte hain, isliye same `id` dono me ho sakti hai.
- `stations` station register hai jiske columns `code`, `zone` hain. Jo station doosre zone me gaya, uski **nayi row** ant me judi. Har code ke liye sirf uski **aakhri** row sahi hai.

Booking **reject** hoti hai agar uska `src` ya `dst` register me nahi hai.

**`zone_report(north, south, stations)` likho** jo **do DataFrames return kare**:

- `rejected`: columns `counter`, `id`, jahan `counter` `N` ya `S` hai. Pehle `north` ki rejected bookings, phir `south` ki, har ek apni table ke order me.
- `report`: columns `zone_src`, `zone_dst`, `bookings`, `weight`: har zone pair (`src` ka zone, `dst` ka zone) jisme kam se kam ek accepted booking ho, uske liye bookings ki ginti aur total weight. `zone_src` phir `zone_dst` ke order me.
