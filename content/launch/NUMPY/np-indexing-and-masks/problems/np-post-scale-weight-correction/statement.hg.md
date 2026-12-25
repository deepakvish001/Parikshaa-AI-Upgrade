Ek post office ka scale bahut halke aur bahut bhaari parcels par galat hai. `w[i]` parcel `i` ki reading hai. Clerk do rules se list theek karta hai, dono **original** readings se tay hote hain:

- `lo` se **kam** reading mein `step` judta hai;
- `hi` se **zyada** reading mein se `step` ghatta hai.

Har parcel **zyada se zyada ek baar** theek hota hai, chahe uski nayi value doosre rule mein aa jaaye.

**Function `correct(w, lo, hi, step)` likho**. `w` ek 1-D `int64` array hai. `w` ko **khud** badlo aur badle gaye parcels ki ginti integer mein return karo. Program wo ginti aur phir `w` print karta hai.
