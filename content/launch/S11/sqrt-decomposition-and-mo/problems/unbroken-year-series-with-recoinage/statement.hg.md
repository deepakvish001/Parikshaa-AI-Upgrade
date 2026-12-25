Ek coin museum me `n` trays ek line me hain, aur tray `i` me saal `year[i]` ka coin hai.

Ek collector trays `l` se `r` ke coins dekhta hai aur unme dikhne wale alag-alag saal likhta hai. Saalon ke group ko wo **unbroken series** kehta hai jab saal ek ke baad ek aate hon (jaise 1951, 1952, 1953) aur group aur lamba na ho sake: usse theek pehle wala aur theek baad wala saal section me na ho. Akela ek saal bhi series ho sakta hai. Ek saal ki kitni copies hain, isse fark nahi padta.

Coins badle bhi jaate hain. `q` events ek ke baad ek hote hain:

- `1 i x`: tray `i` ka coin saal `x` ke coin se badal diya jaata hai.
- `2 l r`: trays `l` se `r` ke baare me ek sawaal.

**Har type 2 event ke liye section me unbroken series ki ginti batao.**

Function `seriesCounts(year, events)` likho (Python aur C me: `series_counts`) jo jawab kram me lautaye.
