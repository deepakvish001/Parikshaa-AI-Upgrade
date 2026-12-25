Ek lottery har ticket number par ek khel khelti hai. Jab tak number me **do barabar digits saath saath** hain, wo do digits mita diye jaate hain aur dono taraf ke hisse jud jaate hain. Jaise `233211` se `233211 → 2211 → 11 → (nothing)` banta hai.

Ticket **gayab** ho jaata hai agar uske saare digits is tarah mit sakein. Ticket numbers me leading zeros nahi hote.

**`lo` se `hi` tak gayab hone wale tickets gino**, modulo `1000000007`.

Numbers bahut lambe ho sakte hain, isliye strings ke roop me diye jaate hain. Function `countVanishing(lo, hi)` likho (Python aur C me: `count_vanishing`) jo ginti lautaye.
