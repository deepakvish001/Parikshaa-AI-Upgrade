**Function `correct(w, lo, hi, step)` likho.** `w` scale readings ka 1-D `int64` array hai, `w[i]` parcel `i` ki. `w` ko **khud** badlo aur badle gaye parcels ki ginti integer me return karo. Dono rules **original** readings se tay hote hain:

- `lo` se **kam** reading me `step` judta hai;
- `hi` se **zyada** reading me se `step` ghatta hai.

Har parcel **zyada se zyada ek baar** theek hota hai, chahe nayi value doosre rule me aa jaaye. Program wo ginti aur phir `w` print karta hai.
