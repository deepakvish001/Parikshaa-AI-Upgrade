Ek courier hub me lockers ki deewar hai, jisme `k` sizes hain, `1` (sabse chhota) se `k` (sabse bada) tak. Size `i` ke `parcels[i]` parcels hain aur size `i` ke `lockers[i]` khaali lockers hain.

Ek locker me ek parcel aata hai. Size `i` ka parcel size `i` ke locker me ja sakta hai, ya **ek size bade** locker (`i + 1`) me, agar wo size maujood ho. Wo kabhi chhote locker me nahi jaata, aur kabhi do ya zyada size upar bhi nahi.

**Batao ki ek saath zyada se zyada kitne parcels lockers me rakhe ja sakte hain.**

Function `maxStored(k, parcels, lockers)` likho (Python aur C me: `max_stored`) jo ye ginti lautaye. Function me dono lists `0` se indexed hain.
