Har sawaal ke paas wale rooms (clusters) hi kholkar notes search karo, aur dekho ki asli sabse paas wale kitne notes phir bhi milte hain.

**`near_rooms(notes, rooms, asks, probe, k)` likho.** Pehle teen integer arrays hain, shape `(n, d)`, `(r, d)` aur `(q, d)`: har row ek point. Do points ka gap jagah-jagah ke squared differences ka jod hai.

- Note us room mein rehta hai jiska usse **gap sabse chhota** hai. Room khaali reh sakta hai.
- Sawaal ke liye sabse chhote gap wale `probe` rooms kholo. Khaali room bhi khula gina jaata hai.
- Khule rooms ke saare notes **read** hote hain. Read notes mein se sawaal ke sabse paas wale `k` do, paas wala pehle. `k` se kam read hue to saare do.
- **True** list saare notes mein se sabse chhote gap wale `k` notes hai. **Catch** ye hai ki tumne kitne true notes diye.

Gap barabar ho to chhota number (room ya note ka) pehle. Notes aur rooms ki ginti 0 se hai.

**Teen integer arrays return karo**: `given`, shape `(q, k)`, note numbers, kam hon to aakhir mein `-1` se bharo; `read`, shape `(q,)`, kitne notes read hue; aur `catch`, shape `(q,)`. Inputs ko mat badalna.

Bahar wala program `read / n` aur `catch / k` ka mean bhi print karta hai.
