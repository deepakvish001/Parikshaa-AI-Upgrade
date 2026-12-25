Electricity board ke paas `f` feeder lines hain. `m` mahino mein har ek ke liye usse pata hai ki feeder mein kitne units **bheje** gaye (`sent`) aur us par ke gharon ko kitne units **bill** hue (`billed`). Loss percent `100 * (sent - billed) / sent` hai. Band feeder ko `0` units mile, tab koi percent nahi hota: report `-1` dikhati hai.

**`loss_report(sent, billed)` likho.** Dono shape `(f, m)` ke `int64` arrays hain. Do `float64` arrays return karo:

- `monthly`, shape `(f, m)`: har feeder aur mahine ka loss percent;
- `overall`, shape `(f,)`: saare `m` mahine milakar har feeder ka loss percent, uske total sent aur total billed units se.

Jahan sent units (mahine ke, ya total) `0` hain, dono mein `-1` aata hai. Program tumhara function NumPy ki aisi setting ke saath call karta hai ki **zero se koi bhi division error deta hai, `0 / 0` bhi**. Inputs ko badalna nahi hai.
