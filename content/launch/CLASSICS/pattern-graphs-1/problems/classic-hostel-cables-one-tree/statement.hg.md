`n` rooms (number `1` se `n`) aur `m` cables wale network ko check karo. Har cable do alag rooms ko dono taraf jodta hai. Do cables ek hi jodi ko bhi jod sakte hain.

Wiring ke do rules hain:

- **Sab tak pahunch:** har room se baaki har room tak ja sakte ho.
- **Koi loop nahi:** kisi room se cable par nikal kar, sirf naye cables lete hue, wapas usi room par nahi aa sakte.

**Batao wiring kaunse rules todti hai:**

- `TREE` agar dono rules sahi hain,
- `LOOP` agar sirf "koi loop nahi" toot-ta hai,
- `APART` agar sirf "sab tak pahunch" toot-ta hai,
- `BOTH` agar dono toot-te hain.

Function `checkWiring(n, links)` likho (Python aur C me: `check_wiring`) jo ye word lautaye.
