Arrival time ka naya model purane ke saath **shadow** mein chala: har ride dono ko gayi, riders ko sirf purana jawab dikha. Log mein pehli kharabi batao, ya bolo ki model ready hai.

**`read_shadow(zone, truth, old, new, ms, deadline, lost_max, slow_max, gap_max, least)` likho.** Pehle paanch 1-D integer arrays hain, har ride ki ek entry: `zone`, `truth`, `old` aur `new` jawab seconds mein, aur `ms`, naye model ka time. Usne jawab hi nahi diya to `new` aur `ms` `-1` hain. `ms`, `deadline` se upar ho to jawab **late** hai. Naya jawab gayab ya late ho to ride **lost** hai, warna **usable**.

- `share`: lost rides / saari rides.
- `tail`: jitne jawab aaye (late bhi), unke `ms` sort karo, kul $m$; jagah $\lceil 0.95\, m \rceil$ wala lo, ginti 1 se. Koi na aaya to `0`.
- `old_err`, `new_err`: har model ka mean $|\text{answer} - \text{truth}|$, **sirf usable rides** par; koi na ho to `0`.
- Har us zone ke liye jisme kam se kam `least` usable rides hain, `gap` = us zone ki usable rides par naya mean error minus purana. Sabse bade gap wala zone (tie: chhota number) aur uska gap do; koi zone layak na ho to `-1` aur `0`.

Verdict **pehli** sahi line hai:

1. `LOST`: `share`, `lost_max` percent se zyada.
2. `SLOW`: `tail`, `slow_max` se zyada.
3. `WORSE`: `new_err`, `old_err` se zyada.
4. `ZONE`: report kiya gap `gap_max` se zyada.
5. `READY`.

**`(verdict, share, tail, old_err, new_err, worst_zone, gap)` return karo.**
