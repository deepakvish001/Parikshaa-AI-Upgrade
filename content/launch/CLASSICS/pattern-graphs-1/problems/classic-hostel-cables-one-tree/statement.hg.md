Ek hostel me `n` rooms hain, number `1` se `n` tak, aur `m` network cables hain. Har cable do alag rooms ko jodta hai aur dono taraf chalta hai. Do cables ek hi jodi rooms ko bhi jod sakte hain.

Warden wiring ko tab sahi maanta hai jab wo do rules maane:

- **Sab tak pahunch:** har room se cables ke raaste baaki har room tak ja sakte ho.
- **Koi loop nahi:** kisi room se cable par nikal kar, sirf naye (ab tak use na kiye) cables lete hue, wapas usi room par kabhi nahi aa sakte.

**Batao ki wiring kaunse rules todti hai.** Jawab ek word hai:

- `TREE` agar dono rules sahi hain,
- `LOOP` agar sirf "koi loop nahi" toot-ta hai,
- `APART` agar sirf "sab tak pahunch" toot-ta hai,
- `BOTH` agar dono toot-te hain.

Function `checkWiring(n, links)` likho (Python aur C me: `check_wiring`) jo ye word lautaye.
