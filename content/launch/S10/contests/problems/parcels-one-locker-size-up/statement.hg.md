Khaali lockers me zyada se zyada parcels rakho.

- `k` sizes hain, `1` (sabse chhota) se `k` (sabse bada) tak.
- Size `i` ke `parcels[i]` parcels aur `lockers[i]` khaali lockers hain.
- Ek locker me ek parcel aata hai.
- Size `i` ka parcel size `i` ke locker me, ya **ek size bade** (`i + 1`, agar ho) me ja sakta hai. Chhote me kabhi nahi, aur do ya zyada size upar bhi nahi.

**Ek saath zyada se zyada kitne parcels rakhe ja sakte hain, batao.**

Function `maxStored(k, parcels, lockers)` likho (Python aur C me: `max_stored`) jo ye number lautaye. Function me dono lists `0` se index hoti hain.
