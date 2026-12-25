Film unit din ka plan chhote notes mein likhti hai, jaise `lights 06:30, shot (07:05)`. Aaj schedule khisak gaya hai, aur note ka har time utne hi minutes se badalna hai.

**`shiftTimes(note, d)` likho jo note return kare jisme har time `d` minutes se khiska ho.**

- Time `HH:MM` likha jaata hai, `00:00` se `23:59` tak. Wo brackets, commas, letters ya `-` se chipka ho sakta hai.
- `d` negative ho sakta hai (pehle). Ghadi gol ghoomti hai: `23:59` ke ek minute baad `00:00` hota hai.
- Naya time bhi do digits, ek colon, do digits mein likha jaata hai.
- Note ka baaki sab bilkul waise hi rehta hai.

Digit ke baad aane wala colon, aur time se chipke digits, aur kahin nahi aate.
