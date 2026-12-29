**`loss_report(sent, billed)` likho.** Dono shape `(f, m)` ke `int64` arrays hain: `f` feeders me har ek me `m` mahino me bheje units, aur bill hue units. Loss percent `100 * (sent - billed) / sent` hai. Do `float64` arrays return karo:

- `monthly`, shape `(f, m)`: har feeder aur mahine ka loss percent;
- `overall`, shape `(f,)`: saare `m` mahine milakar har feeder ka loss percent, uske total sent aur total billed units se.

Jahan sent units (mahine ke, ya total) `0` hain (band feeder), dono me `-1`. Program tumhara function NumPy ki aisi setting ke saath call karta hai ki **zero se koi bhi division error deta hai, `0 / 0` bhi**. Inputs ko mat badlo.
