Ek goods station do counters par parcels book karta hai, **North** aur **South**. Har ek ka apna DataFrame milta hai, `north` aur `south`, columns `id`, `src`, `dst`, `weight`. Dono counters apni numbering khud karte hain, isliye same `id` dono mein ho sakti hai.

`stations` station register hai jiske columns `code`, `zone` hain. Jab koi station doosre zone mein gaya, clerk ne ant mein **nayi row jod di**. Har code ke liye sirf uski **aakhri** row sahi hai.

Booking **reject** hoti hai agar uska `src` ya `dst` register mein nahi hai.

**`zone_report(north, south, stations)` likho** jo do DataFrames return kare:

- `rejected`: columns `counter`, `id`, jahan `counter` `N` ya `S` hai. Pehle `north` ki rejected bookings, phir `south` ki, har ek apni table ke order mein.
- `report`: columns `zone_src`, `zone_dst`, `bookings`, `weight`: har zone pair (`src` ka zone, `dst` ka zone) jisme kam se kam ek accepted booking ho, uske liye bookings ki ginti aur total weight. `zone_src` phir `zone_dst` ke order mein.
