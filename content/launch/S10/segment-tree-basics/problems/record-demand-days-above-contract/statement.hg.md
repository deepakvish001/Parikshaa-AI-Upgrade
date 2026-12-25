Ek factory ka electricity board ke saath power contract hai. Meter `n` dino me har din ki **peak demand** `a[i]` rakhta hai.

Bill check din `l` se `r` tak ek contract level `h` ke saath hota hai. Clerk dino ko kram se padhta hai. Koi din **penalty day** hai agar uski demand

- `h` se **strictly zyada** ho, aur
- is check ke har pehle din ki demand se **strictly zyada** ho (`l` se pehle ke din nahi gine jaate).

Har penalty day par uske **extra** units `a[i] - h` ka charge lagta hai.

Tumhe `q` events milte hain, isi kram me:

- `1 i x 0`: din `i` ki reading sudhaari gayi, ab `a[i] = x`.
- `2 l r h`: **penalty days ki ginti aur unke extra units ka total print karo.**

Function `recordDays(a, events)` likho (Python aur C me: `record_days`) jo har type 2 event ke liye ginti aur total lautaye.
