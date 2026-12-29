`w` wards, har ek mein `b` beds, ke liye **`Patient`, `Bed`, `Ward`, `Hospital` aur ye functions likho**. Patient ke `id`, `name`, `days` hain; bed mein ek patient ya koi nahi. `Bed` mein `int ward`, `int number`, `int used`, `Patient patient`. Wards aur beds 1 se. Program ek `Hospital h` rakhta hai.

- `void initHospital(Hospital *h, int w, int b)`
- `Bed *admit(Hospital *h, int id, const char *name, int ward)`: us ward ka sabse chhota free bed, days 0. Ward full ya `id` pehle se bed mein ho to `NULL`.
- `Bed *findBed(Hospital *h, int id)`: patient ka bed, ya `NULL`.
- `int discharge(Hospital *h, int id)`: bed free karke days, `id` na ho to `-1`.
- `Bed *transfer(Hospital *h, int id, int ward)`: patient ko naam, days samet `ward` ke sabse chhote free bed par. Pehle se us ward mein ho to kuch nahi hilta, wahi bed. `id` na ho ya ward full ho to `NULL`.
- `int swapBeds(Hospital *h, int x, int y)`: dono beds badlein; `1`, ya koi na ho to `0`.
- `int wardCount(const Hospital *h, int ward)`: used beds ki ginti.
