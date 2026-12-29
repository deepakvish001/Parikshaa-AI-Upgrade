Har bill ke **payment mode** (jaise `cash` ya `upi`) aur **basket size** (jaise `small` ya `large`) ko numbers mein badlo.

Modes ka koi kram nahi, isliye har mode ka apna switch: bill mein wo mode hai to `1`, warna `0`. Sizes ka kram hai, isliye size uss kram mein apni jagah ban jaata hai.

**`switch_rows(old_modes, modes, order, sizes)` likho.** Chaaron words ke 1-D arrays hain.

- `old_modes` mein pichhle saal ke bills ke modes hain. Uske har alag mode ka ek switch column hai. Columns modes ke **dictionary order** mein hain.
- `modes` aur `sizes` mein har naye bill ke do words hain.
- `order` basket sizes chhote se bade tak deta hai, har ek ek baar. Pehle ki jagah `0`, agle ki `1`, aur aage.

Har naye bill ki ek row wala **poore numbers ka 2-D array return karo**: pehle switches, phir aakhri column mein size ki jagah.

- Jo mode `old_modes` mein nahi, uske liye **koi switch on nahi**: sab `0`.
- Jo size `order` mein nahi, uski jagah `-1`.
