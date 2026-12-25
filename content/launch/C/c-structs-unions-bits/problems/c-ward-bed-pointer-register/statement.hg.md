Ek hospital mein `w` wards hain, har ek mein `b` beds. Patient ke paas `id`, `name` aur `days` ki ginti hai. Bed ward ke andar hota hai aur usme ek patient hota hai ya koi nahi.

**Types `Patient`, `Bed`, `Ward`, `Hospital` aur neeche ke functions likho.** `Bed` mein `int ward`, `int number`, `int used` aur `Patient patient` hain. Wards aur beds 1 se number hote hain. Program ek `Hospital h` rakhta hai.

- `void initHospital(Hospital *h, int w, int b)`
- `Bed *admit(Hospital *h, int id, const char *name, int ward)`: us ward ka sabse chhote number wala free bed, days 0. Ward full ho ya `id` pehle se kisi bed mein ho to `NULL`.
- `Bed *findBed(Hospital *h, int id)`: patient ka bed, ya `NULL`.
- `int discharge(Hospital *h, int id)`: bed free karta hai aur days return karta hai, `id` na ho to `-1`.
- `Bed *transfer(Hospital *h, int id, int ward)`: patient ko naam aur days ke saath `ward` ke sabse chhote free bed par le jaata hai. Patient pehle se us ward mein ho to kuch nahi hilta aur wahi bed return hota hai. `id` na ho ya ward full ho to `NULL`.
- `int swapBeds(Hospital *h, int x, int y)`: dono patients beds badal lete hain; `1` return, ya koi ek na ho to `0`.
- `int wardCount(const Hospital *h, int ward)`: used beds ki ginti.
