`lo` se `hi` tak ke wo numbers gino jinke saare digits pairs me mit sakte hain.

- Jab tak number me **do barabar padosi digits** hain, wo dono mit jaate hain aur dono sides jud jaati hain.
- `233211` banta hai `233211 → 2211 → 11 → (nothing)`.
- Number **vanish** hota hai agar uske saare digits is tarah mit sakein. Leading zeros nahi hote.

**`lo` se `hi` tak ke vanishing numbers gino**, modulo `1000000007`.

Numbers bahut lambe ho sakte hain, isliye strings me diye jaate hain. Function `countVanishing(lo, hi)` likho (Python aur C me: `count_vanishing`) jo ginti lautaye.
