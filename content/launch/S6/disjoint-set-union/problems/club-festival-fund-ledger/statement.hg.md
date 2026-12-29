**Har kharch ke liye print karo ki dene ke baad gullak me kitne rupees bache, ya `-1` agar kharch refuse hua.**

- `n` students hain. Har ek apne alag club se shuru karta hai, khaali gullak ke saath.
- Teen tarah ki entries hain:
  - `1 a b`: `a` aur `b` ke clubs merge hote hain, aur gullak ek ho jaate hain. Pehle se ek club hon to kuch nahi hota.
  - `2 x v`: `x` wale club ko `v` rupees donate hote hain.
  - `3 x v`: `x` wala club `v` rupees kharch karna chahta hai.
- Kharch tabhi hota hai jab gullak me kam se kam `v` rupees hon. Refuse hua kharch kuch nahi leta.

`fundLedger(n, entries)` likho (Python aur C me: `fund_ledger`) jo har kharch ke liye order se ek number lautaye.
