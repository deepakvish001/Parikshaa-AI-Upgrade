Ek cab app ke paas pahunchne ke time ka naya model hai. Ek din wo purane ke saath **chupchaap** chalta hai: har ride dono ko bheji jaati hai, rider ko sirf purana jawab dikhta hai. Tumhe log milta hai aur pehli kharabi ka naam batana hai, ya kehna hai ki model taiyaar hai.

Ride $i$ ke liye log mein uska `zone`, asli time `truth`, `old` aur `new` jawab (sab seconds mein) aur `ms` hai, yaani naye model ne kitna time liya. Naye model ne jawab diya hi nahi to `new` aur `ms` dono `-1` hain. Jis jawab ka `ms` `deadline` se zyada hai wo **late** aaya aur kaam nahi aa sakta tha. Naya jawab gayab ya late ho to ride **lost** hai, warna **usable** hai.

Ye nikalo:

- `share`: lost rides bhaag saari rides.
- `tail`: jo bhi jawab aaye, late wale bhi, unke `ms` sort karo, kul $m$; 1 se ginte hue $\lceil 0.95\, m \rceil$ number wala lo. Koi jawab nahi aaya to `0`.
- `old_err` aur `new_err`: har model ka $|\text{answer} - \text{truth}|$ ka mean, dono **sirf usable rides** par. Koi usable ride na ho to dono `0`.
- Jis zone mein kam se kam `least` usable rides hain, uska `gap`: us zone ki usable rides par naya mean error minus purana. Sabse bade gap wala zone (barabari par sabse chhota number) aur wo gap batao; kisi zone mein itni rides na hon to `-1` aur `0`.

Verdict wo **pehli** line hai jo sach ho:

1. `LOST`: `share` `lost_max` percent se zyada hai.
2. `SLOW`: `tail` `slow_max` se zyada hai.
3. `WORSE`: `new_err` `old_err` se zyada hai.
4. `ZONE`: bataya gaya gap `gap_max` se zyada hai.
5. `READY`.

**`read_shadow(zone, truth, old, new, ms, deadline, lost_max, slow_max, gap_max, least)` likho.** Pehle paanch 1-D integer arrays hain. `(verdict, share, tail, old_err, new_err, worst_zone, gap)` return karo.
